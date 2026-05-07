/*
  Warnings:

  - You are about to drop the column `specs` on the `product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `product` DROP COLUMN `specs`,
    MODIFY `description` VARCHAR(191) NULL;
