-- AlterTable
ALTER TABLE "AgreementCriteria" ALTER COLUMN "agreement" DROP NOT NULL;

-- AlterTable
ALTER TABLE "AllowlistInitialData" ALTER COLUMN "admins" SET DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "members" SET DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "CouncilCreationForm" ALTER COLUMN "membersSelectionType" DROP NOT NULL,
ALTER COLUMN "collaborators" SET DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "KycCriteria" ALTER COLUMN "verifiers" SET DEFAULT ARRAY[]::TEXT[];
