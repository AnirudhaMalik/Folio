/*
  Warnings:

  - The `lastActivityDate` column on the `UserStats` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "UserStats" DROP COLUMN "lastActivityDate",
ADD COLUMN     "lastActivityDate" TIMESTAMP(3);
