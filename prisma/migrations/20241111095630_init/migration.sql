-- CreateEnum
CREATE TYPE "MemberSelectionType" AS ENUM ('ALLOWLIST', 'ELECTION');

-- CreateEnum
CREATE TYPE "ThresholdType" AS ENUM ('ABSOLUTE', 'RELATIVE');

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Council" (
    "id" TEXT NOT NULL,
    "deployed" BOOLEAN NOT NULL DEFAULT false,
    "chain" INTEGER,
    "treeId" INTEGER,
    "hsg" TEXT,
    "membersSelectionModule" TEXT,
    "membersCriteriaModule" TEXT,
    "organizationId" TEXT NOT NULL,

    CONSTRAINT "Council_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CouncilCreationForm" (
    "id" TEXT NOT NULL,
    "councilId" TEXT NOT NULL,
    "creator" TEXT NOT NULL,
    "membersSelectionType" "MemberSelectionType" NOT NULL,
    "thresholdType" "ThresholdType",
    "maxCouncilMembers" INTEGER,
    "thresholdTarget" INTEGER,
    "thresholdMin" INTEGER,
    "collaborators" TEXT[],

    CONSTRAINT "CouncilCreationForm_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AllowlistInitialData" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,
    "admins" TEXT[],
    "members" TEXT[],

    CONSTRAINT "AllowlistInitialData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ElectionInitialData" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,

    CONSTRAINT "ElectionInitialData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgreementCriteria" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,
    "agreement" TEXT NOT NULL,

    CONSTRAINT "AgreementCriteria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TokenCriteria" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,

    CONSTRAINT "TokenCriteria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KycCriteria" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,
    "verifiers" TEXT[],

    CONSTRAINT "KycCriteria_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Organization_name_key" ON "Organization"("name");

-- CreateIndex
CREATE UNIQUE INDEX "CouncilCreationForm_councilId_key" ON "CouncilCreationForm"("councilId");

-- CreateIndex
CREATE UNIQUE INDEX "AllowlistInitialData_formId_key" ON "AllowlistInitialData"("formId");

-- CreateIndex
CREATE UNIQUE INDEX "ElectionInitialData_formId_key" ON "ElectionInitialData"("formId");

-- CreateIndex
CREATE UNIQUE INDEX "AgreementCriteria_formId_key" ON "AgreementCriteria"("formId");

-- CreateIndex
CREATE UNIQUE INDEX "TokenCriteria_formId_key" ON "TokenCriteria"("formId");

-- CreateIndex
CREATE UNIQUE INDEX "KycCriteria_formId_key" ON "KycCriteria"("formId");

-- AddForeignKey
ALTER TABLE "Council" ADD CONSTRAINT "Council_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CouncilCreationForm" ADD CONSTRAINT "CouncilCreationForm_councilId_fkey" FOREIGN KEY ("councilId") REFERENCES "Council"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AllowlistInitialData" ADD CONSTRAINT "AllowlistInitialData_formId_fkey" FOREIGN KEY ("formId") REFERENCES "CouncilCreationForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ElectionInitialData" ADD CONSTRAINT "ElectionInitialData_formId_fkey" FOREIGN KEY ("formId") REFERENCES "CouncilCreationForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgreementCriteria" ADD CONSTRAINT "AgreementCriteria_formId_fkey" FOREIGN KEY ("formId") REFERENCES "CouncilCreationForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TokenCriteria" ADD CONSTRAINT "TokenCriteria_formId_fkey" FOREIGN KEY ("formId") REFERENCES "CouncilCreationForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KycCriteria" ADD CONSTRAINT "KycCriteria_formId_fkey" FOREIGN KEY ("formId") REFERENCES "CouncilCreationForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
