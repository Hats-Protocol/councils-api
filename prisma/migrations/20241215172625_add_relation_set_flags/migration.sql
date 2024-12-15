-- AlterTable
ALTER TABLE "CouncilCreationForm" ADD COLUMN     "adminsSet" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "agreementAdminsSet" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "complianceAdminsSet" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "membersSet" BOOLEAN NOT NULL DEFAULT false;
