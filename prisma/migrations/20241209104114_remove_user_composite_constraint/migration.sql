/*
  Warnings:

  - You are about to drop the `AgreementCriteria` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `AllowlistInitialData` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ElectionInitialData` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `KycCriteria` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TokenCriteria` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "AgreementCriteria" DROP CONSTRAINT "AgreementCriteria_formId_fkey";

-- DropForeignKey
ALTER TABLE "AllowlistInitialData" DROP CONSTRAINT "AllowlistInitialData_formId_fkey";

-- DropForeignKey
ALTER TABLE "ElectionInitialData" DROP CONSTRAINT "ElectionInitialData_formId_fkey";

-- DropForeignKey
ALTER TABLE "KycCriteria" DROP CONSTRAINT "KycCriteria_formId_fkey";

-- DropForeignKey
ALTER TABLE "TokenCriteria" DROP CONSTRAINT "TokenCriteria_formId_fkey";

-- AlterTable
ALTER TABLE "CouncilCreationForm" ADD COLUMN     "agreement" TEXT,
ADD COLUMN     "holdTokens" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "passCompliance" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "signAgreement" BOOLEAN NOT NULL DEFAULT false;

-- DropTable
DROP TABLE "AgreementCriteria";

-- DropTable
DROP TABLE "AllowlistInitialData";

-- DropTable
DROP TABLE "ElectionInitialData";

-- DropTable
DROP TABLE "KycCriteria";

-- DropTable
DROP TABLE "TokenCriteria";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_Members" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_Admins" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_AgreementAdmins" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_ComplianceAdmins" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_Members_AB_unique" ON "_Members"("A", "B");

-- CreateIndex
CREATE INDEX "_Members_B_index" ON "_Members"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_Admins_AB_unique" ON "_Admins"("A", "B");

-- CreateIndex
CREATE INDEX "_Admins_B_index" ON "_Admins"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AgreementAdmins_AB_unique" ON "_AgreementAdmins"("A", "B");

-- CreateIndex
CREATE INDEX "_AgreementAdmins_B_index" ON "_AgreementAdmins"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_ComplianceAdmins_AB_unique" ON "_ComplianceAdmins"("A", "B");

-- CreateIndex
CREATE INDEX "_ComplianceAdmins_B_index" ON "_ComplianceAdmins"("B");

-- AddForeignKey
ALTER TABLE "_Members" ADD CONSTRAINT "_Members_A_fkey" FOREIGN KEY ("A") REFERENCES "CouncilCreationForm"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Members" ADD CONSTRAINT "_Members_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Admins" ADD CONSTRAINT "_Admins_A_fkey" FOREIGN KEY ("A") REFERENCES "CouncilCreationForm"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Admins" ADD CONSTRAINT "_Admins_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AgreementAdmins" ADD CONSTRAINT "_AgreementAdmins_A_fkey" FOREIGN KEY ("A") REFERENCES "CouncilCreationForm"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AgreementAdmins" ADD CONSTRAINT "_AgreementAdmins_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ComplianceAdmins" ADD CONSTRAINT "_ComplianceAdmins_A_fkey" FOREIGN KEY ("A") REFERENCES "CouncilCreationForm"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ComplianceAdmins" ADD CONSTRAINT "_ComplianceAdmins_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
