import { PrismaClient } from "@prisma/client";
import {
  Resolvers,
  Organization as GQLOrganization,
  Council as GQLCouncil,
  CouncilCreationForm as GQLCouncilCreationForm,
} from "./generated/graphql";
import { toMemberSelectionType, toThresholdType } from "./utils";

const prisma = new PrismaClient();

export const resolvers: Resolvers = {
  Query: {
    organizations: async (_, __, { user }) => {
      console.log("user", user);
      const orgs = await prisma.organization.findMany();
      return orgs;
    },
    councils: async () => {
      const councils = await prisma.council.findMany();
      return councils;
    },
    organization: async (_, { id }) => {
      const organization = await prisma.organization.findUnique({
        where: { id },
      });
      if (!organization) {
        throw new Error(`Organization with ID ${id} not found`);
      }
      return organization;
    },
    council: async (_, { id }) => {
      const council = await prisma.council.findUnique({
        where: { id },
      });
      if (!council) {
        throw new Error(`Council with ID ${id} not found`);
      }
      return council;
    },
    councilCreationForms: async () => {
      const forms = await prisma.councilCreationForm.findMany();
      return forms.map((form) => ({
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      }));
    },
    councilCreationForm: async (_, { id }) => {
      const form = await prisma.councilCreationForm.findUnique({
        where: { id },
      });
      if (!form) {
        throw new Error(`Council creation form with ID ${id} not found`);
      }
      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },
  },
  Mutation: {
    createOrganization: async (_, { name }) => {
      const organization = await prisma.organization.create({
        data: { name },
      });
      return organization;
    },
    updateOrganization: async (_, { id, name }) => {
      const organization = await prisma.organization.update({
        where: { id },
        data: { name },
      });
      return organization;
    },
    createCouncil: async (
      _,
      {
        deployed,
        chain,
        treeId,
        hsg,
        membersSelectionModule,
        membersCriteriaModule,
        organizationId,
      }
    ) => {
      const council = await prisma.council.create({
        data: {
          deployed,
          chain,
          treeId,
          hsg,
          membersSelectionModule,
          membersCriteriaModule,
          organization: { connect: { id: organizationId } },
        },
      });
      return council;
    },
    updateCouncil: async (
      _,
      {
        id,
        deployed,
        chain,
        treeId,
        hsg,
        membersSelectionModule,
        membersCriteriaModule,
      }
    ) => {
      const council = await prisma.council.update({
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
      return council;
    },
    createCouncilCreationForm: async (
      _,
      {
        councilId,
        creator,
        membersSelectionType,
        thresholdType,
        maxCouncilMembers,
        thresholdTarget,
        thresholdMin,
        collaborators,
        membersAllowlist,
        membersElection,
        agreementCriteria,
        tokenCriteria,
        kycCriteria,
        organizationName,
        councilName,
        chain,
        councilDescription,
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
          membersAllowlist: membersAllowlist
            ? {
                create: {
                  admins: membersAllowlist.admins,
                  members: membersAllowlist.members,
                },
              }
            : undefined,
          membersElection: membersElection
            ? {
                create: {},
              }
            : undefined,
          agreementCriteria: agreementCriteria
            ? {
                create: {
                  agreement: agreementCriteria.agreement,
                },
              }
            : undefined,
          tokenCriteria: tokenCriteria
            ? {
                create: {},
              }
            : undefined,
          kycCriteria: kycCriteria
            ? {
                create: {
                  verifiers: kycCriteria.verifiers,
                },
              }
            : undefined,
        },
        include: {
          membersAllowlist: true,
          membersElection: true,
          agreementCriteria: true,
          tokenCriteria: true,
          kycCriteria: true,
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
        membersSelectionType,
        thresholdType,
        maxCouncilMembers,
        thresholdTarget,
        thresholdMin,
        collaborators,
        membersAllowlist,
        membersElection,
        agreementCriteria,
        tokenCriteria,
        kycCriteria,
        organizationName,
        councilName,
        chain,
        councilDescription,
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
          collaborators: collaborators || undefined,
          membersAllowlist: membersAllowlist
            ? {
                upsert: {
                  create: {
                    admins: membersAllowlist.admins,
                    members: membersAllowlist.members,
                  },
                  update: {
                    admins: membersAllowlist.admins,
                    members: membersAllowlist.members,
                  },
                },
              }
            : undefined,
          membersElection: membersElection
            ? {
                upsert: {
                  create: {},
                  update: {},
                },
              }
            : undefined,
          agreementCriteria: agreementCriteria
            ? {
                upsert: {
                  create: {
                    agreement: agreementCriteria.agreement,
                  },
                  update: {
                    agreement: agreementCriteria.agreement,
                  },
                },
              }
            : undefined,
          tokenCriteria: tokenCriteria
            ? {
                upsert: {
                  create: {},
                  update: {},
                },
              }
            : undefined,
          kycCriteria: kycCriteria
            ? {
                upsert: {
                  create: {
                    verifiers: kycCriteria.verifiers,
                  },
                  update: {
                    verifiers: kycCriteria.verifiers,
                  },
                },
              }
            : undefined,
        },
        include: {
          membersAllowlist: true,
          membersElection: true,
          agreementCriteria: true,
          tokenCriteria: true,
          kycCriteria: true,
        },
      });
      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },
  },
  Organization: {
    councils: (parent: GQLOrganization) => {
      return prisma.council.findMany({
        where: { organizationId: parent.id },
      });
    },
  },
  Council: {
    organization: async (parent: GQLCouncil) => {
      const council = await prisma.council.findUnique({
        where: { id: parent.id },
        include: { organization: true },
      });

      if (!council) {
        throw new Error(`Council with ID ${parent.id} not found`);
      }

      return council.organization;
    },
    creationForm: async (parent: GQLCouncil) => {
      const council = await prisma.council.findUnique({
        where: { id: parent.id },
        include: { creationForm: true },
      });

      if (!council) {
        throw new Error(`Council with ID ${parent.id} not found`);
      }

      if (!council.creationForm) {
        throw new Error(`Council with ID ${parent.id} has no creation form`);
      }

      const membersSelectionType = toMemberSelectionType(
        council.creationForm.membersSelectionType
      );
      const thresholdType = toThresholdType(council.creationForm.thresholdType);

      return {
        ...council.creationForm,
        membersSelectionType,
        thresholdType,
      };
    },
  },
  CouncilCreationForm: {
    council: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { council: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.council;
    },
    membersAllowlist: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { membersAllowlist: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.membersAllowlist;
    },
    membersElection: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { membersElection: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.membersElection;
    },
    agreementCriteria: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { agreementCriteria: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.agreementCriteria;
    },
    tokenCriteria: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { tokenCriteria: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.tokenCriteria;
    },
    kycCriteria: async (parent: GQLCouncilCreationForm) => {
      const councilCreationForm = await prisma.councilCreationForm.findUnique({
        where: { id: parent.id },
        include: { kycCriteria: true },
      });

      if (!councilCreationForm) {
        throw new Error(`Council creation form with ID ${parent.id} not found`);
      }

      return councilCreationForm.kycCriteria;
    },
  },
};
