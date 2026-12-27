import { Prisma } from "@prisma/client";
import { GraphQLError } from "graphql";

import { prisma } from "./lib/prisma";

/** Who is making the request. `internal` is a caller that holds INTERNAL_API_KEY. */
export type Viewer = { kind: "anonymous" } | { kind: "wallet"; address: string } | { kind: "internal" };

export interface Context {
  viewer: Viewer;
  /** Set by `visibleUserIds`, once per request. */
  visibleUserIds?: Promise<Set<string>>;
}

type UserRef = { id: string };

const unauthenticated = () =>
  new GraphQLError("You must be authenticated to perform this action", {
    extensions: { code: "UNAUTHENTICATED", http: { status: 401 } },
  });

const forbidden = (message: string) =>
  new GraphQLError(message, { extensions: { code: "FORBIDDEN", http: { status: 403 } } });

const sameAddress = (address: string) => ({ equals: address, mode: "insensitive" as const });

/** Forms the wallet may change: it created them or is one of their admins. */
const formsEditableBy = (address: string): Prisma.CouncilCreationFormWhereInput => ({
  OR: [{ creator: sameAddress(address) }, { admins: { some: { address: sameAddress(address) } } }],
});

/** Forms the wallet has a managing role on. Compliance and agreement admins email members but cannot edit the form. */
const formsManagedBy = (address: string): Prisma.CouncilCreationFormWhereInput => ({
  OR: [
    formsEditableBy(address),
    { complianceAdmins: { some: { address: sameAddress(address) } } },
    { agreementAdmins: { some: { address: sameAddress(address) } } },
  ],
});

/** Every relation from a user to a form. */
const FORM_RELATIONS = ["memberOf", "adminOf", "agreementAdminOf", "complianceAdminOf", "payerOf"] as const;

const onSomeForm = (form: Prisma.CouncilCreationFormWhereInput): Prisma.UserWhereInput[] =>
  FORM_RELATIONS.map((relation) => ({ [relation]: { some: form } }));

const onlyOnForms = (form: Prisma.CouncilCreationFormWhereInput): Prisma.UserWhereInput[] =>
  FORM_RELATIONS.map((relation) => ({ [relation]: { every: form } }));

export const requireAuthenticated = ({ viewer }: Context) => {
  if (viewer.kind === "anonymous") throw unauthenticated();
};

/** Restricts a resolver to callers that hold INTERNAL_API_KEY. */
export const internalOnly =
  <Parent, Args, Result>(resolve: (parent: Parent, args: Args, context: Context) => Result) =>
  (parent: Parent, args: Args, context: Context): Result => {
    requireAuthenticated(context);
    if (context.viewer.kind !== "internal") throw forbidden("This operation requires the internal API key");
    return resolve(parent, args, context);
  };

export const canEditForm = async (id: string, { viewer }: Context): Promise<boolean> => {
  if (viewer.kind === "anonymous") return false;
  if (viewer.kind === "internal") return true;
  return (await prisma.councilCreationForm.count({ where: { id, AND: formsEditableBy(viewer.address) } })) > 0;
};

export const requireCanEditForm = async (id: string, context: Context) => {
  requireAuthenticated(context);
  if (!(await canEditForm(id, context))) {
    throw forbidden("You must be the creator or an admin to update this form");
  }
};

const visibleUserIds = (context: Context, address: string) =>
  (context.visibleUserIds ??= prisma.user
    .findMany({
      where: {
        OR: [
          { address: sameAddress(address) },
          { createdBy: sameAddress(address) },
          ...onSomeForm(formsManagedBy(address)),
        ],
      },
      select: { id: true },
    })
    .then((users) => new Set(users.map(({ id }) => id))));

/** Whether the viewer may read a user's email and Telegram handle. */
export const canSeeContact = async (userId: string, context: Context): Promise<boolean> => {
  const { viewer } = context;
  if (viewer.kind === "anonymous") return false;
  if (viewer.kind === "internal") return true;
  return (await visibleUserIds(context, viewer.address)).has(userId);
};

/**
 * A form's managers can read its users' contact details, so attaching a user to a form discloses them.
 * Only a viewer who can already read those details may attach the user.
 */
export const requireCanAttachUsers = async (users: (UserRef | UserRef[] | null | undefined)[], context: Context) => {
  for (const { id } of users.flatMap((user) => user ?? [])) {
    if (!(await canSeeContact(id, context))) throw forbidden(`You cannot add user ${id} to a council`);
  }
};

/**
 * A user's address decides which forms it administers, so changing a user affects every form it is on.
 * The viewer must be able to edit all of them, unless it is updating its own record and keeping the address.
 */
export const requireCanUpdateUser = async (
  { id, address }: UserRef & { address?: string | null },
  context: Context,
) => {
  requireAuthenticated(context);
  const { viewer } = context;
  if (viewer.kind !== "wallet") return;

  const isOwnRecord = { id, address: sameAddress(viewer.address) };
  const keepsAddress = address == null || address.toLowerCase() === viewer.address.toLowerCase();
  if (keepsAddress && (await prisma.user.count({ where: isOwnRecord }))) return;

  const editable = formsEditableBy(viewer.address);
  const allowed = await prisma.user.count({
    where: {
      id,
      OR: [{ createdBy: sameAddress(viewer.address) }, ...onSomeForm(editable)],
      AND: onlyOnForms(editable),
    },
  });
  if (!allowed) throw forbidden("You must be able to edit every council this user is on");
};

/** The address to store as a new record's `createdBy`. */
export const creatorAddress = ({ viewer }: Context) => (viewer.kind === "wallet" ? viewer.address : undefined);

/** A council page shows the linked form, so only the wallet that created the council may link one. */
export const requireCanLinkCouncil = async (councilId: string, formId: string, context: Context) => {
  const { viewer } = context;
  if (viewer.kind === "internal") return;
  requireAuthenticated(context);
  if (viewer.kind !== "wallet") return;

  const allowed = await prisma.council.count({
    where: {
      id: councilId,
      OR: [{ createdBy: sameAddress(viewer.address) }, { creationForm: { id: formId } }],
    },
  });
  if (!allowed) throw forbidden("Only the wallet that created this council may link a form to it");
};
