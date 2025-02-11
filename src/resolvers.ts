import { CouncilCreationForm, PrismaClient } from "@prisma/client";
import { GQLQueryCouncilsArgs, GQLResolvers, GQLNotification } from "./generated/graphql";
import { toMemberSelectionType, toThresholdType } from "./utils";

const prisma = new PrismaClient();

// Helper function to check for duplicate addresses within a role
const checkDuplicateAddressesInRole = (
  users: { id: string; address: string; email: string; name?: string | null }[] | undefined | null,
  roleName: string,
) => {
  if (!users) return;

  const addressCounts = users.reduce(
    (acc, user) => {
      acc[user.address] = (acc[user.address] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const duplicateAddresses = Object.entries(addressCounts)
    .filter(([, count]) => count > 1)
    .map(([address]) => address);

  if (duplicateAddresses.length > 0) {
    throw new Error(`Duplicate addresses found in ${roleName} role: ${duplicateAddresses.join(", ")}`);
  }
};

export const resolvers: GQLResolvers = {
  Query: {
    organizations: async () => {
      return prisma.organization.findMany();
    },

    councils: async (__, args: Partial<GQLQueryCouncilsArgs>) => {
      return prisma.council.findMany({
        where: args.where || {},
      });
    },

    organization: async (__, { id }) => {
      const org = await prisma.organization.findUnique({ where: { id } });
      if (!org) throw new Error(`Organization with ID ${id} not found`);
      return org;
    },

    council: async (__, { id }) => {
      const council = await prisma.council.findUnique({ where: { id } });
      if (!council) throw new Error(`Council with ID ${id} not found`);
      return council;
    },

    councilCreationForms: async () => {
      const forms = await prisma.councilCreationForm.findMany({
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
          payer: true,
        },
      });
      return forms.map((form: CouncilCreationForm) => ({
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      }));
    },

    councilCreationForm: async (__, { id }) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
        },
      });
      if (!form) throw new Error(`Form with ID ${id} not found`);
      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },

    users: async () => {
      return prisma.user.findMany();
    },

    user: async (__, { id }) => {
      return prisma.user.findUnique({
        where: { id },
        include: {
          // notifications: true,
        },
      });
    },

    notifications: async () => {
      return prisma.notification.findMany() as unknown as Promise<GQLNotification[]>; // TODO hack
    },

    notification: async (__, { id }) => {
      return prisma.notification.findUnique({ where: { id } }) as unknown as Promise<GQLNotification>; // TODO hack
    },
  },

  Mutation: {
    createUser: async (__, { address, email, name, telegram }) => {
      return prisma.user.create({
        data: { address, email, name, telegram },
      });
    },

    createOrganization: async (__, { name }) => {
      return prisma.organization.create({
        data: { name },
      });
    },

    createCouncil: async (
      __,
      { deployed, organizationId, hsg, chain, treeId, membersSelectionModule, membersCriteriaModule },
    ) => {
      return prisma.council.create({
        data: { deployed, organizationId, hsg, chain, treeId, membersSelectionModule, membersCriteriaModule },
      });
    },

    createCouncilCreationForm: async (
      __,
      {
        creator,
        organizationName,
        councilName,
        chain,
        councilDescription,
        membersSelectionType,
        thresholdType,
        maxCouncilMembers,
        thresholdTarget,
        thresholdMin,
        collaborators,
        members,
        admins,
        agreementAdmins,
        agreement,
        complianceAdmins,
        memberRequirements,
        createComplianceAdminRole,
        createAgreementAdminRole,
        payer,
        tokenAmount,
        tokenAddress,
      },
    ) => {
      // Check for duplicates within each role
      checkDuplicateAddressesInRole(members, "members");
      checkDuplicateAddressesInRole(admins, "admins");
      checkDuplicateAddressesInRole(agreementAdmins, "agreement admins");
      checkDuplicateAddressesInRole(complianceAdmins, "compliance admins");

      const form = await prisma.councilCreationForm.create({
        data: {
          creator,
          organizationName,
          councilName,
          chain,
          councilDescription,
          membersSelectionType,
          thresholdType,
          maxCouncilMembers,
          thresholdTarget,
          thresholdMin,
          collaborators: collaborators || [],
          agreement,
          signAgreement: memberRequirements?.signAgreement ?? false,
          holdTokens: memberRequirements?.holdTokens ?? false,
          passCompliance: memberRequirements?.passCompliance ?? false,
          createComplianceAdminRole,
          createAgreementAdminRole,
          tokenAmount,
          tokenAddress,
          members: members ? { connect: members.map((user) => ({ id: user.id })) } : undefined,
          admins: admins ? { connect: admins.map((user) => ({ id: user.id })) } : undefined,
          agreementAdmins: agreementAdmins ? { connect: agreementAdmins.map((user) => ({ id: user.id })) } : undefined,
          complianceAdmins: complianceAdmins
            ? { connect: complianceAdmins.map((user) => ({ id: user.id })) }
            : undefined,
          payer: payer ? { connect: { id: payer.id } } : undefined,
          membersSet: members !== undefined,
          adminsSet: admins !== undefined,
          agreementAdminsSet: agreementAdmins !== undefined,
          complianceAdminsSet: complianceAdmins !== undefined,
        },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
          payer: true,
        },
      });

      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },

    updateCouncilCreationForm: async (
      __,
      {
        id,
        creator,
        organizationName,
        councilName,
        councilId,
        chain,
        councilDescription,
        membersSelectionType,
        thresholdType,
        maxCouncilMembers,
        thresholdTarget,
        thresholdMin,
        collaborators,
        members,
        admins,
        agreementAdmins,
        agreement,
        complianceAdmins,
        memberRequirements,
        createComplianceAdminRole,
        createAgreementAdminRole,
        payer,
        tokenAmount,
        tokenAddress,
      },
    ) => {
      // Check for duplicates within each role
      checkDuplicateAddressesInRole(members, "members");
      checkDuplicateAddressesInRole(admins, "admins");
      checkDuplicateAddressesInRole(agreementAdmins, "agreement admins");
      checkDuplicateAddressesInRole(complianceAdmins, "compliance admins");
      console.log('tokenAmount', tokenAmount);

      const form = await prisma.councilCreationForm.update({
        where: { id },
        data: {
          creator,
          organizationName,
          councilId: councilId ?? undefined,
          councilName,
          chain,
          councilDescription,
          membersSelectionType,
          thresholdType,
          maxCouncilMembers,
          thresholdTarget,
          thresholdMin,
          collaborators: collaborators ?? undefined,
          agreement,
          signAgreement: memberRequirements?.signAgreement ?? undefined,
          holdTokens: memberRequirements?.holdTokens ?? undefined,
          passCompliance: memberRequirements?.passCompliance ?? undefined,
          createComplianceAdminRole: createComplianceAdminRole ?? undefined,
          createAgreementAdminRole: createAgreementAdminRole ?? undefined,
          tokenAmount: tokenAmount ?? undefined,
          tokenAddress: tokenAddress ?? undefined,
          members: members ? { set: members.map((user) => ({ id: user.id })) } : undefined,
          admins: admins ? { set: admins.map((user) => ({ id: user.id })) } : undefined,
          agreementAdmins: agreementAdmins ? { set: agreementAdmins.map((user) => ({ id: user.id })) } : undefined,
          complianceAdmins: complianceAdmins ? { set: complianceAdmins.map((user) => ({ id: user.id })) } : undefined,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          payer: (payer ? { connect: { id: payer.id } } : undefined) as any,
          membersSet: members !== undefined ? true : undefined,
          adminsSet: admins !== undefined ? true : undefined,
          agreementAdminsSet: agreementAdmins !== undefined ? true : undefined,
          complianceAdminsSet: complianceAdmins !== undefined ? true : undefined,
        },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
          payer: true,
        },
      });

      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },

    createNotification: async (__, { councilId, notificationId, address, userId, sent, sentAt, variables }: any) => {
      return prisma.notification.create({
        data: { councilId, notificationId, address, userId, sent, sentAt, variables },
      }) as unknown as Promise<GQLNotification>; // TODO fix this mask
    },

    updateNotification: async (__: any, { id, sent, sentAt }: any) => {
      return prisma.notification.update({
        where: { id },
        data: { sent, sentAt },
      }) as unknown as Promise<GQLNotification>; // TODO fix this mask
    },

    updateUser: async (__, { id, address, email, name, telegram }) => {
      return prisma.user.update({
        where: { id },
        data: {
          address: address ?? undefined,
          email: email ?? undefined,
          name: name ?? undefined,
          telegram: telegram ?? undefined,
        },
      });
    },

    // TODO: Add organizationId to the updateCouncil mutation
    updateCouncil: async (__, { id, deployed, membersSelectionModule, membersCriteriaModule }) => {
      return prisma.council.update({
        where: { id },
        data: { deployed, membersSelectionModule, membersCriteriaModule },
      });
    },
  },

  // Type resolvers
  Organization: {
    councils: (parent) => {
      return prisma.council.findMany({ where: { organizationId: parent.id } });
    },
  },

  Council: {
    organization: async (parent) => {
      const council = await prisma.council.findUnique({
        where: { id: parent.id },
        include: { organization: true },
      });
      if (!council) throw new Error(`Council with ID ${parent.id} not found`);

      return council.organization;
    },
    creationForm: (parent) => {
      return prisma.councilCreationForm.findUnique({ where: { councilId: parent.id } });
    },
  },

  User: {
    memberOf: (parent) => {
      return prisma.councilCreationForm.findMany({
        where: {
          members: {
            some: { address: parent.address },
          },
        },
      });
    },
    adminOf: (parent) => {
      return prisma.councilCreationForm.findMany({
        where: {
          admins: {
            some: { address: parent.address },
          },
        },
      });
    },
    agreementAdminOf: (parent) => {
      return prisma.councilCreationForm.findMany({
        where: { agreementAdmins: { some: { address: parent.address } } },
      });
    },
    complianceAdminOf: (parent) => {
      return prisma.councilCreationForm.findMany({
        where: { complianceAdmins: { some: { address: parent.address } } },
      });
    },
  },

  CouncilCreationForm: {
    council: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { council: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);

      return form.council;
    },

    members: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { members: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);

      return form.membersSet ? form.members : null;
    },

    admins: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { admins: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);

      return form.adminsSet ? form.admins : null;
    },

    agreementAdmins: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { agreementAdmins: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);
      return form.agreementAdminsSet ? form.agreementAdmins : null;
    },

    complianceAdmins: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { complianceAdmins: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);
      return form.complianceAdminsSet ? form.complianceAdmins : null;
    },

    memberRequirements: (parent) => {
      return {
        signAgreement: parent.signAgreement,
        holdTokens: parent.holdTokens,
        passCompliance: parent.passCompliance,
      };
    },

    payer: async (parent) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { payer: true },
      });
      if (!form) throw new Error(`Form with ID ${parent.id} not found`);
      return form.payer;
    },
  },
};
