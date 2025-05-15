import { CouncilCreationForm, PrismaClient } from "@prisma/client";
import { GQLQueryCouncilsArgs, GQLResolvers } from "./generated/graphql";
import { toMemberSelectionType, toThresholdType } from "./utils";
import { GraphQLError } from "graphql";

const prisma = new PrismaClient();

// Custom error classes
class AuthenticationError extends GraphQLError {
  constructor(message: string) {
    super(message, {
      extensions: {
        code: "UNAUTHENTICATED",
        http: { status: 401 },
      },
    });
  }
}

class AuthorizationError extends GraphQLError {
  constructor(message: string) {
    super(message, {
      extensions: {
        code: "FORBIDDEN",
        http: { status: 403 },
      },
    });
  }
}

// Helper function to check if user is authenticated
const checkAuthenticated = (userWallet: string | null | undefined, apiKey?: string | null | undefined) => {
  if (!userWallet && !apiKey) {
    throw new AuthenticationError("You must be authenticated to perform this action");
  }
};

// Helper function to check if user can update council creation form
const checkCanUpdateForm = async (formId: string, userWallet: string | null | undefined) => {
  checkAuthenticated(userWallet);

  const form = await prisma.councilCreationForm.findUnique({
    where: { id: formId },
    include: {
      admins: true,
    },
  });

  if (!form) {
    throw new GraphQLError(`Form with ID ${formId} not found`, {
      extensions: {
        code: "NOT_FOUND",
        http: { status: 404 },
      },
    });
  }

  if (
    form.creator?.toLowerCase() !== userWallet?.toLowerCase() &&
    !form.admins.some((admin) => admin.address?.toLowerCase() === userWallet?.toLowerCase())
  ) {
    throw new AuthorizationError("You must be the creator or an admin to update this form");
  }
};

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

// Helper function to validate CUID format
// CUIDs are 25 characters long and start with 'c'
const isValidCUID = (id: string) => {
  return /^c[a-z0-9]{24}$/.test(id);
};

export const resolvers: GQLResolvers = {
  Query: {
    organizations: async (__, { where }) => {
      if (where?.userAddress) {
        // Find all organizations that have councils with creation forms where the user is in any role
        const orgs = await prisma.organization.findMany({
          where: {
            councils: {
              some: {
                creationForm: {
                  OR: [
                    {
                      members: {
                        some: {
                          address: {
                            equals: where.userAddress,
                            mode: "insensitive",
                          },
                        },
                      },
                    },
                    {
                      admins: {
                        some: {
                          address: {
                            equals: where.userAddress,
                            mode: "insensitive",
                          },
                        },
                      },
                    },
                    {
                      agreementAdmins: {
                        some: {
                          address: {
                            equals: where.userAddress,
                            mode: "insensitive",
                          },
                        },
                      },
                    },
                    {
                      complianceAdmins: {
                        some: {
                          address: {
                            equals: where.userAddress,
                            mode: "insensitive",
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        });
        return orgs;
      }

      if (where?.name) {
        const orgs = await prisma.organization.findMany({
          where: { name: { mode: "insensitive", equals: where.name } },
        });
        return orgs;
      }

      const orgs = await prisma.organization.findMany();
      return orgs;
    },

    councils: async (__, args: Partial<GQLQueryCouncilsArgs>) => {
      return prisma.council.findMany({
        where: args.where || {},
      });
    },

    organization: async (__, { id }) => {
      if (!id) throw new Error("ID is required");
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
      // First validate the ID format
      if (!isValidCUID(id)) {
        throw new GraphQLError(`Invalid council draft ID format`, {
          extensions: {
            code: "BAD_REQUEST",
            http: { status: 400 },
          },
        });
      }

      const form = await prisma.councilCreationForm.findUnique({
        where: { id },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
        },
      });

      if (!form) {
        throw new GraphQLError(`Council draft not found`, {
          extensions: {
            code: "NOT_FOUND",
            http: { status: 404 },
          },
        });
      }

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
      const notifications = await prisma.notification.findMany({ include: { user: true } });
      return notifications.map((notification) => ({
        ...notification,
        email: notification.email!,
        sentAt: notification.sentAt?.toISOString(),
        createdAt: notification.createdAt.toISOString(),
        updatedAt: notification.updatedAt.toISOString(),
      }));
    },

    notification: async (__, { id }) => {
      const notification = await prisma.notification.findUnique({ where: { id }, include: { user: true } });
      if (!notification) throw new Error(`Notification with ID ${id} not found`);
      return {
        ...notification,
        email: notification.email!,
        sentAt: notification.sentAt?.toISOString(),
        createdAt: notification.createdAt.toISOString(),
        updatedAt: notification.updatedAt.toISOString(),
      };
    },
  },

  Mutation: {
    createUser: async (__, { address, email, name, telegram }, context) => {
      checkAuthenticated(context.user);
      return prisma.user.create({
        data: { address, email, name, telegram },
      });
    },

    createOrganization: async (__, { name }, context) => {
      checkAuthenticated(context.user);
      return prisma.organization.create({ data: { name } });
    },

    createCouncil: async (
      __,
      { deployed, organizationId, hsg, chain, treeId, membersSelectionModule, membersCriteriaModule },
      context,
    ) => {
      checkAuthenticated(context.user);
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
        completedOptionalSteps,
        eligibilityRequirements,
      },
      context,
    ) => {
      checkAuthenticated(context.user);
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
          membersSet: members !== undefined ? true : undefined,
          adminsSet: admins !== undefined ? true : undefined,
          agreementAdminsSet: agreementAdmins !== undefined ? true : undefined,
          complianceAdminsSet: complianceAdmins !== undefined ? true : undefined,
          ...(eligibilityRequirements !== undefined ? { eligibilityRequirements } : {}),
          ...(completedOptionalSteps !== undefined ? { completedOptionalSteps } : {}),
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
        eligibilityRequirements,
        completedOptionalSteps,
      },
      context,
    ) => {
      await checkCanUpdateForm(id, context.user);
      // Check for duplicates within each role
      checkDuplicateAddressesInRole(members, "members");
      checkDuplicateAddressesInRole(admins, "admins");
      checkDuplicateAddressesInRole(agreementAdmins, "agreement admins");
      checkDuplicateAddressesInRole(complianceAdmins, "compliance admins");

      const form = await prisma.councilCreationForm.update({
        where: { id },
        data: {
          creator,
          organizationName,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          councilId: (councilId ?? undefined) as any,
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
          payer: payer ? { connect: { id: payer.id } } : undefined,
          membersSet: members !== undefined ? true : undefined,
          adminsSet: admins !== undefined ? true : undefined,
          agreementAdminsSet: agreementAdmins !== undefined ? true : undefined,
          complianceAdminsSet: complianceAdmins !== undefined ? true : undefined,
          ...(eligibilityRequirements !== undefined ? { eligibilityRequirements } : {}),
          ...(completedOptionalSteps !== undefined ? { completedOptionalSteps } : {}),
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

    createNotification: async (__, { councilId, notificationId, email, userId, variables }, context) => {
      checkAuthenticated(context.user);
      const result = await prisma.notification.create({
        data: {
          councilId,
          notificationId,
          email,
          userId,
          variables,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        include: { user: true },
      });

      return {
        ...result,
        email: result.email!,
        sentAt: result.sentAt?.toISOString(),
        createdAt: result.createdAt.toISOString(),
        updatedAt: result.updatedAt.toISOString(),
      };
    },

    createNotifications: async (__, { notifications }, context) => {
      checkAuthenticated(context.user, context.token);
      const result = await prisma.notification.createManyAndReturn({
        data: notifications,
        include: { user: true },
      });

      return result.map((notification) => ({
        ...notification,
        user: notification.user!,
        email: notification.email!,
        sentAt: notification.sentAt?.toISOString(),
        createdAt: notification.createdAt.toISOString(),
        updatedAt: notification.updatedAt.toISOString(),
      }));
    },

    updateNotification: async (__, { id, sent, sentAt, notSentReason }, context) => {
      checkAuthenticated(context.user, context.token);
      const result = await prisma.notification.update({
        where: { id },
        data: { sent, sentAt: sentAt ? new Date(sentAt) : undefined, notSentReason },
        include: { user: true },
      });

      return {
        ...result,
        email: result.email!,
        sentAt: result.sentAt?.toISOString(),
        createdAt: result.createdAt.toISOString(),
        updatedAt: result.updatedAt.toISOString(),
      };
    },

    updateUser: async (__, { id, address, email, name, telegram }, context) => {
      checkAuthenticated(context.user);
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

    updateOrganization: async (__, { id, name }, context) => {
      checkAuthenticated(context.user);
      return prisma.organization.update({
        where: { id },
        data: { name },
      });
    },

    updateCouncil: async (
      __,
      { id, deployed, chain, treeId, hsg, membersSelectionModule, membersCriteriaModule },
      context,
    ) => {
      checkAuthenticated(context.user);
      return prisma.council.update({
        where: { id },
        data: {
          deployed,
          chain,
          treeId,
          hsg,
          membersSelectionModule,
          membersCriteriaModule,
        },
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
