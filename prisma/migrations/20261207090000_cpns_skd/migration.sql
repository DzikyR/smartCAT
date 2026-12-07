-- SmartCAT: SKD CPNS 2026 — subtes TWK/TIU/TKP, soal PG_TKP berbobot, pembahasan, mode penilaian SKD.
-- Semua kolom baru nullable/berdefault: data SmartTest lama tetap sah.

-- AlterEnum
ALTER TYPE "QuestionType" ADD VALUE 'PG_TKP';

-- CreateEnum
CREATE TYPE "Subtes" AS ENUM ('TWK', 'TIU', 'TKP');

-- CreateEnum
CREATE TYPE "ScoringMode" AS ENUM ('STANDARD', 'SKD_CPNS');

-- AlterTable
ALTER TABLE "questions" ADD COLUMN "subtes" "Subtes",
ADD COLUMN "pembahasan" TEXT;

-- AlterTable
ALTER TABLE "exam_questions" ADD COLUMN "subtes" "Subtes",
ADD COLUMN "pembahasan" TEXT;

-- AlterTable
ALTER TABLE "exams" ADD COLUMN "showReview" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "scoringMode" "ScoringMode" NOT NULL DEFAULT 'STANDARD';

-- AlterTable
ALTER TABLE "attempts" ADD COLUMN "skdResult" JSONB;

-- CreateIndex
CREATE INDEX "questions_subjectId_subtes_idx" ON "questions"("subjectId", "subtes");
