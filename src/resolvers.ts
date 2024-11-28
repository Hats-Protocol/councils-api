import { PrismaClient } from "@prisma/client";
import {
  Resolvers,
  Organization as GQLOrganization,
  Council as GQLCouncil,
  CouncilCreationForm as GQLCouncilCreationForm,
  AllowlistInitialData as GQLAllowlistInitialData,
  ElectionInitialData as GQLElectionInitialData,
  AgreementCriteria as GQLAgreementCriteria,
  TokenCriteria as GQLTokenCriteria,
  KycCriteria as GQLKycCriteria,
} from "./generated/graphql";
import { toMemberSelectionType, toThresholdType } from "./utils";

const prisma = new PrismaClient();

export const resolvers: Resolvers = {
  Query: {
    organizations: async (_, __, { user }) => {
      console.log("user", user);
      const orgs = await prisma.organization.findMany();
      return orgs as GQLOrganization[];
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
      return organization as GQLOrganization;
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
      return organization as GQLOrganization;
    },
    updateOrganization: async (_, { id, name }) => {
      const organization = await prisma.organization.update({
        where: { id },
        data: { name },
      });
      return organization as GQLOrganization;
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
          collaborators: collaborators ?? undefined,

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
      });

      return {
        ...form,
        membersSelectionType: toMemberSelectionType(form.membersSelectionType),
        thresholdType: toThresholdType(form.thresholdType),
      };
    },
    createAllowlistInitialData: async (_, { formId, admins, members }) => {
      const allowlist = await prisma.allowlistInitialData.create({
        data: {
          form: { connect: { id: formId } },
          admins: admins || [],
          members: members || [],
        },
      });
      return allowlist;
    },
    updateAllowlistInitialData: async (_, { id, admins, members }) => {
      const allowlist = await prisma.allowlistInitialData.update({
        where: { id },
        data: {
          admins: admins ?? undefined,
          members: members ?? undefined,
        },
      });
      return allowlist;
    },
    createAgreementCriteria: async (_, { formId, agreement }) => {
      const agreementCriteria = await prisma.agreementCriteria.create({
        data: {
          form: { connect: { id: formId } },
          agreement: agreement || null,
        },
      });
      return agreementCriteria;
    },
    updateAgreementCriteria: async (_, { id, agreement }) => {
      const agreementCriteria = await prisma.agreementCriteria.update({
        where: { id },
        data: {
          agreement: agreement ?? undefined,
        },
      });
      return agreementCriteria;
    },
    createKycCriteria: async (_, { formId, verifiers }) => {
      const kycCriteria = await prisma.kycCriteria.create({
        data: {
          form: { connect: { id: formId } },
          verifiers: verifiers || [],
        },
      });
      return kycCriteria;
    },
    updateKycCriteria: async (_, { id, verifiers }) => {
      const kycCriteria = await prisma.kycCriteria.update({
        where: { id },
        data: {
          verifiers: verifiers ?? undefined,
        },
      });
      return kycCriteria;
    },
    createElectionInitialData: async (_, { formId }) => {
      const election = await prisma.electionInitialData.create({
        data: {
          form: { connect: { id: formId } },
        },
      });
      return election;
    },
    updateElectionInitialData: async (_, { id }) => {
      const election = await prisma.electionInitialData.update({
        where: { id },
        data: {},
      });
      return election;
    },
    createTokenCriteria: async (_, { formId }) => {
      const tokenCriteria = await prisma.tokenCriteria.create({
        data: {
          form: { connect: { id: formId } },
        },
      });
      return tokenCriteria;
    },
    updateTokenCriteria: async (_, { id }) => {
      const tokenCriteria = await prisma.tokenCriteria.update({
        where: { id },
        data: {},
      });
      return tokenCriteria;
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

      return council.organization as GQLOrganization;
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
  AllowlistInitialData: {
    form: async (parent: GQLAllowlistInitialData) => {
      const allowlist = await prisma.allowlistInitialData.findUnique({
        where: { id: parent.id },
        include: { form: true },
      });

      if (!allowlist) {
        throw new Error(`Allowlist with ID ${parent.id} not found`);
      }

      return {
        ...allowlist.form,
        membersSelectionType: toMemberSelectionType(
          allowlist.form.membersSelectionType
        ),
        thresholdType: toThresholdType(allowlist.form.thresholdType),
      };
    },
  },
  ElectionInitialData: {
    form: async (parent: GQLElectionInitialData) => {
      const election = await prisma.electionInitialData.findUnique({
        where: { id: parent.id },
        include: { form: true },
      });

      if (!election) {
        throw new Error(`Election with ID ${parent.id} not found`);
      }

      return {
        ...election.form,
        membersSelectionType: toMemberSelectionType(
          election.form.membersSelectionType
        ),
        thresholdType: toThresholdType(election.form.thresholdType),
      };
    },
  },
  AgreementCriteria: {
    form: async (parent: GQLAgreementCriteria) => {
      const agreement = await prisma.agreementCriteria.findUnique({
        where: { id: parent.id },
        include: { form: true },
      });

      if (!agreement) {
        throw new Error(`Agreement criteria with ID ${parent.id} not found`);
      }

      return {
        ...agreement.form,
        membersSelectionType: toMemberSelectionType(
          agreement.form.membersSelectionType
        ),
        thresholdType: toThresholdType(agreement.form.thresholdType),
      };
    },
  },
  TokenCriteria: {
    form: async (parent: GQLTokenCriteria) => {
      const token = await prisma.tokenCriteria.findUnique({
        where: { id: parent.id },
        include: { form: true },
      });

      if (!token) {
        throw new Error(`Token criteria with ID ${parent.id} not found`);
      }

      return {
        ...token.form,
        membersSelectionType: toMemberSelectionType(
          token.form.membersSelectionType
        ),
        thresholdType: toThresholdType(token.form.thresholdType),
      };
    },
  },
  KycCriteria: {
    form: async (parent: GQLKycCriteria) => {
      const kyc = await prisma.kycCriteria.findUnique({
        where: { id: parent.id },
        include: { form: true },
      });

      if (!kyc) {
        throw new Error(`KYC criteria with ID ${parent.id} not found`);
      }

      return {
        ...kyc.form,
        membersSelectionType: toMemberSelectionType(
          kyc.form.membersSelectionType
        ),
        thresholdType: toThresholdType(kyc.form.thresholdType),
      };
    },
  },
};
