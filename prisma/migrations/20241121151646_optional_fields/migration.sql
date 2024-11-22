-- DropForeignKey
ALTER TABLE "CouncilCreationForm" DROP CONSTRAINT "CouncilCreationForm_councilId_fkey";

-- AlterTable
ALTER TABLE "CouncilCreationForm" ALTER COLUMN "councilId" DROP NOT NULL,
ALTER COLUMN "creator" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "CouncilCreationForm" ADD CONSTRAINT "CouncilCreationForm_councilId_fkey" FOREIGN KEY ("councilId") REFERENCES "Council"("id") ON DELETE SET NULL ON UPDATE CASCADE;
