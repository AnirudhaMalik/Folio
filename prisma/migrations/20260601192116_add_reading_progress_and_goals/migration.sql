-- AlterTable
ALTER TABLE "User" ADD COLUMN     "yearlyGoal" INTEGER NOT NULL DEFAULT 50;

-- AlterTable
ALTER TABLE "UserBook" ADD COLUMN     "currentPage" INTEGER NOT NULL DEFAULT 0;
