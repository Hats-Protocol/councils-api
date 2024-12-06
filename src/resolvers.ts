import { PrismaClient } from "@prisma/client";
import { Resolvers } from "./generated/graphql";
import { toMemberSelectionType, toThresholdType } from "./utils";

const prisma = new PrismaClient();

export const resolvers: Resolvers = {
  Query: {
    organizations: async () => {
      return prisma.organization.findMany();
    },

    councils: async () => {
      return prisma.council.findMany();
    },

    organization: async (_, { id }) => {
      const org = await prisma.organization.findUnique({ where: { id } });
      if (!org) throw new Error(`Organization with ID ${id} not found`);
      return org;
    },

    council: async (_, { id }) => {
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
        },
      });
      return forms.map((form) => ({
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      }));
    },

    councilCreationForm: async (_, { id }) => {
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

    user: async (_, { address }) => {
      return prisma.user.findUnique({
        where: { address },
      });
    },
  },

  Mutation: {
    createUser: async (_, { address, email, name }) => {
      return prisma.user.create({
        data: {
          address,
          email,
          name,
        },
      });
    },

    createCouncilCreationForm: async (
      _,
      {
        councilId,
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
      }
    ) => {
      const form = await prisma.councilCreationForm.create({
        data: {
          council: councilId ? { connect: { id: councilId } } : undefined,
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
          members: {
            connect: members?.map((user) => ({ address: user.address })) || [],
          },
          admins: {
            connect: admins?.map((user) => ({ address: user.address })) || [],
          },
          agreementAdmins: {
            connect:
              agreementAdmins?.map((user) => ({ address: user.address })) || [],
          },
          complianceAdmins: {
            connect:
              complianceAdmins?.map((user) => ({ address: user.address })) ||
              [],
          },
        },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
        },
      });

      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },

    updateCouncilCreationForm: async (
      _,
      {
        id,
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
      }
    ) => {
      const form = await prisma.councilCreationForm.update({
        where: { id },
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
          collaborators: collaborators ?? undefined,
          agreement,
          signAgreement: memberRequirements?.signAgreement ?? undefined,
          holdTokens: memberRequirements?.holdTokens ?? undefined,
          passCompliance: memberRequirements?.passCompliance ?? undefined,
          members: members
            ? {
                set: members.map((user) => ({ address: user.address })),
              }
            : undefined,
          admins: admins
            ? {
                set: admins.map((user) => ({ address: user.address })),
              }
            : undefined,
          agreementAdmins: agreementAdmins
            ? {
                set: agreementAdmins.map((user) => ({ address: user.address })),
              }
            : undefined,
          complianceAdmins: complianceAdmins
            ? {
                set: complianceAdmins.map((user) => ({
                  address: user.address,
                })),
              }
            : undefined,
        },
        include: {
          members: true,
          admins: true,
          agreementAdmins: true,
          complianceAdmins: true,
        },
      });

      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },

    // ... keep existing organization and council mutations ...
  },

  // Type resolvers
  Organization: {
    councils: (parent) => {
      return prisma.council.findMany({
        where: { organizationId: parent.id },
      });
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
      return prisma.councilCreationForm.findUnique({
        where: { councilId: parent.id },
      });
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
        where: {
          agreementAdmins: {
            some: { address: parent.address },
          },
        },
      });
    },
    complianceAdminOf: (parent) => {
      return prisma.councilCreationForm.findMany({
        where: {
          complianceAdmins: {
            some: { address: parent.address },
          },
        },
      });
    },
  },
};
