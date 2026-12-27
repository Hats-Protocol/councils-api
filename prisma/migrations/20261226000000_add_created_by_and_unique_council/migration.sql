-- AlterTable
ALTER TABLE "User" ADD COLUMN     "createdBy" TEXT;

-- AlterTable
ALTER TABLE "Council" ADD COLUMN     "createdBy" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Council_chain_hsg_key" ON "Council"("chain", "hsg");
