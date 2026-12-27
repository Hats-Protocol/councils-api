import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { after, beforeEach, test } from "node:test";

import { graphql, isNonNullType, isScalarType, isListType, isEnumType, GraphQLInputType } from "graphql";
import { createSchema } from "graphql-yoga";

import { Context, Viewer } from "./authorization";
import { prisma } from "./lib/prisma";
import { resolvers } from "./resolvers";

const schema = createSchema<Context>({
  typeDefs: readFileSync(join(__dirname, "schema.graphql"), "utf8"),
  resolvers,
});

const wallet = (address: string): Viewer => ({ kind: "wallet", address });
const anonymous: Viewer = { kind: "anonymous" };
const internal: Viewer = { kind: "internal" };

const run = async (viewer: Viewer, source: string, variableValues?: Record<string, unknown>) => {
  const { data, errors } = await graphql({ schema, source, variableValues, contextValue: { viewer } as Context });
  // GraphQL results have null prototypes, which deepEqual rejects
  return { data: JSON.parse(JSON.stringify(data ?? null)), code: errors?.[0]?.extensions.code, errors };
};

const user = (address: string) =>
  prisma.user.create({ data: { address, email: `${address}@example.com`, telegram: `tg-${address}` } });

const seed = async () => {
  const [admin, member, compliance, payer] = await Promise.all(
    ["0xAdmin", "0xMember", "0xCompliance", "0xPayer"].map(user),
  );
  const organization = await prisma.organization.create({ data: { name: "Org" } });
  const council = await prisma.council.create({ data: { organizationId: organization.id, hsg: "0xHsg", chain: 10 } });
  const form = await prisma.councilCreationForm.create({
    data: {
      creator: "0xCreator",
      council: { connect: { id: council.id } },
      membersSet: true,
      adminsSet: true,
      complianceAdminsSet: true,
      members: { connect: { id: member.id } },
      admins: { connect: { id: admin.id } },
      complianceAdmins: { connect: { id: compliance.id } },
      payer: { connect: { id: payer.id } },
    },
  });
  return { admin, member, compliance, payer, organization, council, form };
};
let data: Awaited<ReturnType<typeof seed>>;

beforeEach(async () => {
  await prisma.notification.deleteMany();
  await prisma.councilCreationForm.deleteMany();
  await prisma.council.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.user.deleteMany();
  data = await seed();
});
after(() => prisma.$disconnect());

const COUNCILS = `{ councils(where: { hsg: "0xHsg", chain: 10 }) { creationForm {
  members { id name address email telegram } payer { email } } } }`;
const readMember = async (viewer: Viewer) => {
  const result = await run(viewer, COUNCILS);
  assert.equal(result.errors, undefined);
  const { members, payer } = result.data.councils[0].creationForm;
  return { address: members[0].address, email: members[0].email, telegram: members[0].telegram, payer: payer?.email };
};
const visible = { address: "0xMember", email: "0xMember@example.com", telegram: "tg-0xMember" };
const hidden = { address: "0xMember", email: null, telegram: null };

test("contact details are visible only to the person and the council's managers", async () => {
  assert.deepEqual(await readMember(anonymous), { ...hidden, payer: undefined });
  assert.deepEqual(await readMember(wallet("0xStranger")), { ...hidden, payer: undefined });
  assert.deepEqual(await readMember(wallet("0xmember")), { ...visible, payer: undefined });
  assert.deepEqual(await readMember(wallet("0xCompliance")), { ...visible, payer: undefined });
  assert.deepEqual(await readMember(wallet("0xcreator")), { ...visible, payer: "0xPayer@example.com" });
  assert.deepEqual(await readMember(wallet("0xAdmin")), { ...visible, payer: "0xPayer@example.com" });
});

// Operations a signed-in wallet may call. Every other operation, including any added later, must be internal-only.
const WALLET_OPERATIONS = new Set([
  "organizations",
  "councils",
  "organization",
  "council",
  "councilCreationForm",
  "createOrganization",
  "createCouncil",
  "createUser",
  "createCouncilCreationForm",
  "updateCouncilCreationForm",
  "updateUser",
]);

const literal = (type: GraphQLInputType): string => {
  if (isNonNullType(type)) return literal(type.ofType);
  if (isListType(type)) return "[]";
  if (isScalarType(type)) return { Int: "1", Boolean: "true" }[type.name] ?? '"x"';
  if (isEnumType(type)) return type.getValues()[0].name;
  return "{}";
};

test("every other operation requires the internal key, and no mutation is anonymous", async () => {
  for (const [kind, type] of [
    ["query", schema.getQueryType()!],
    ["mutation", schema.getMutationType()!],
  ] as const) {
    for (const field of Object.values(type.getFields())) {
      const args = field.args
        .filter((arg) => isNonNullType(arg.type))
        .map((arg) => `${arg.name}: ${literal(arg.type)}`);
      const source = `${kind} { ${field.name}${args.length ? `(${args.join(", ")})` : ""} { __typename } }`;
      const isWalletOperation = WALLET_OPERATIONS.has(field.name);

      if (kind === "mutation" || !isWalletOperation) {
        assert.equal((await run(anonymous, source)).code, "UNAUTHENTICATED", field.name);
      }
      if (!isWalletOperation) {
        assert.equal((await run(wallet("0xAdmin"), source)).code, "FORBIDDEN", field.name);
      }
    }
  }
  assert.equal((await run(internal, "{ users { email } }")).data.users.length, 4);
});

const UPDATE_USER = `mutation ($id: ID!) { updateUser(id: $id, name: "New") { name email } }`;
test("only an editor of every council a user is on may update that user", async () => {
  const { member } = data;
  for (const address of ["0xStranger", "0xCompliance"]) {
    assert.equal((await run(wallet(address), UPDATE_USER, { id: member.id })).code, "FORBIDDEN", address);
  }
  assert.deepEqual((await run(wallet("0xAdmin"), UPDATE_USER, { id: member.id })).data.updateUser, {
    name: "New",
    email: "0xMember@example.com",
  });

  await prisma.councilCreationForm.create({ data: { creator: "0xOther", members: { connect: { id: member.id } } } });
  assert.equal((await run(wallet("0xAdmin"), UPDATE_USER, { id: member.id })).code, "FORBIDDEN");
});

const CREATE_FORM = `mutation ($admins: [UserInput!]) { createCouncilCreationForm(creator: "0xStranger", admins: $admins) { id admins { id email } } }`;
const UPDATE_FORM = `mutation ($id: ID!, $members: [UserInput!], $payer: UserInput) {
  updateCouncilCreationForm(id: $id, members: $members, payer: $payer) { members { id email } payer { email } } }`;
const input = ({ id, address }: { id: string; address: string }) => ({ id, address, email: "guess@example.com" });

test("a stranger cannot attach someone else's user to their own form", async () => {
  const stranger = wallet("0xStranger");
  assert.equal((await run(stranger, CREATE_FORM, { admins: [input(data.member)] })).code, "FORBIDDEN");

  const own = await prisma.councilCreationForm.create({ data: { creator: "0xStranger" } });
  assert.equal((await run(stranger, UPDATE_FORM, { id: own.id, members: [input(data.member)] })).code, "FORBIDDEN");
  assert.equal((await run(stranger, UPDATE_FORM, { id: own.id, payer: input(data.payer) })).code, "FORBIDDEN");
  assert.equal((await run(stranger, UPDATE_FORM, { id: data.form.id, members: [] })).code, "FORBIDDEN");
});

test("the app's flow works: create a user, start a draft, add a member and a payer", async () => {
  const viewer = wallet("0xStranger");
  const create = (address: string) =>
    run(viewer, `mutation { createUser(address: "${address}", email: "${address}@example.com") { id address email } }`);

  const self = (await create("0xStranger")).data.createUser;
  assert.equal(self.email, "0xStranger@example.com");
  const draft = (await run(viewer, CREATE_FORM, { admins: [self] })).data.createCouncilCreationForm;
  assert.equal(draft.admins[0].email, self.email);

  const invited = (await create("0xInvited")).data.createUser;
  assert.equal(invited.email, "0xInvited@example.com");
  const updated = await run(viewer, UPDATE_FORM, { id: draft.id, members: [invited], payer: invited });
  assert.deepEqual(updated.data.updateCouncilCreationForm, {
    members: [{ id: invited.id, email: invited.email }],
    payer: { email: invited.email },
  });
});

test("a user may update their own details but not move the record to another address", async () => {
  const update = `mutation ($id: ID!, $address: String) { updateUser(id: $id, address: $address, email: "new@example.com") { email } }`;
  const own = { id: data.member.id, address: "0xmember" };
  assert.equal((await run(wallet("0xMember"), update, own)).data.updateUser.email, "new@example.com");
  for (const address of ["0xCreator", ""]) {
    const moved = { id: data.member.id, address };
    assert.equal((await run(wallet("0xMember"), update, moved)).code, "FORBIDDEN", `address "${address}"`);
  }
});

const createCouncil = (viewer: Viewer, hsg: string) =>
  run(
    viewer,
    `mutation ($org: ID!, $hsg: String) {
    createCouncil(deployed: true, chain: 10, hsg: $hsg, organizationId: $org) { id } }`,
    { org: data.organization.id, hsg },
  );
const LINK = `mutation ($id: ID!, $councilId: ID) { updateCouncilCreationForm(id: $id, councilId: $councilId) { council { id } } }`;

test("a council cannot be duplicated, and only its creator can link a form to it", async () => {
  assert.notEqual((await createCouncil(wallet("0xStranger"), "0xHsg")).errors, undefined);
  assert.equal(await prisma.council.count(), 1);

  const councilId = (await createCouncil(wallet("0xDeployer"), "0xNew")).data.createCouncil.id;
  const theirs = await prisma.councilCreationForm.create({ data: { creator: "0xStranger" } });
  assert.equal((await run(wallet("0xStranger"), LINK, { id: theirs.id, councilId })).code, "FORBIDDEN");

  const own = await prisma.councilCreationForm.create({ data: { creator: "0xDeployer" } });
  const linked = await run(wallet("0xdeployer"), LINK, { id: own.id, councilId });
  assert.equal(linked.data.updateCouncilCreationForm.council.id, councilId);
});
