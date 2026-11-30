-- AlterTable
ALTER TABLE "Monster" ADD COLUMN     "createdById" TEXT;

-- AddForeignKey
ALTER TABLE "Monster" ADD CONSTRAINT "Monster_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
