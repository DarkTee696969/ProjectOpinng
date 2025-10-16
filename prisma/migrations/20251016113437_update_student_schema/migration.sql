/*
  Warnings:

  - You are about to drop the `Document` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "PhaseStatus" AS ENUM ('NONE', 'PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "ResultStatus" AS ENUM ('WAITING', 'CONFIRMED', 'CANCELLED');

-- DropForeignKey
ALTER TABLE "public"."Document" DROP CONSTRAINT "Document_userId_fkey";

-- DropTable
DROP TABLE "public"."Document";

-- DropTable
DROP TABLE "public"."User";

-- DropEnum
DROP TYPE "public"."DocStatus";

-- DropEnum
DROP TYPE "public"."FinalStatus";

-- CreateTable
CREATE TABLE "Student" (
    "id" SERIAL NOT NULL,
    "citizen_id" TEXT NOT NULL,
    "password" TEXT,
    "laser_code" TEXT,
    "title" TEXT NOT NULL,
    "firstname" TEXT NOT NULL,
    "middlename" TEXT,
    "lastname" TEXT NOT NULL,
    "birthdate" TIMESTAMP(3) NOT NULL,
    "province" TEXT NOT NULL,
    "school" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "gap_score" DOUBLE PRECISION,
    "math_score" DOUBLE PRECISION,
    "sci_score" DOUBLE PRECISION,
    "isRegistered" BOOLEAN NOT NULL DEFAULT false,
    "phase2_file_path" TEXT,
    "phase2_status" "PhaseStatus" NOT NULL DEFAULT 'PENDING',
    "exam_number" TEXT,
    "exam_room" TEXT,
    "exam_location" TEXT,
    "phase3_file_path" TEXT,
    "phase3_status" "PhaseStatus" NOT NULL DEFAULT 'NONE',
    "result_status" "ResultStatus" NOT NULL DEFAULT 'WAITING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Student_citizen_id_key" ON "Student"("citizen_id");

-- CreateIndex
CREATE UNIQUE INDEX "Student_email_key" ON "Student"("email");
