-- AlterTable
ALTER TABLE "CouncilCreationForm" ADD COLUMN     "payerId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "telegram" TEXT;

-- AddForeignKey
ALTER TABLE "CouncilCreationForm" ADD CONSTRAINT "CouncilCreationForm_payerId_fkey" FOREIGN KEY ("payerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
