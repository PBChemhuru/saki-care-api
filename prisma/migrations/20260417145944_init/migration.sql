/*
  Warnings:

  - A unique constraint covering the columns `[phoneNumber]` on the table `Technician` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `phoneNumber` to the `Technician` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Technician" ADD COLUMN     "phoneNumber" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Technician_phoneNumber_key" ON "Technician"("phoneNumber");
