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
    organizations: async () => {
      const orgs = await prisma.organization.findMany();
      return orgs;
    },
    councils: async () => {
      const councils = await prisma.council.findMany();
      return councils;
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
