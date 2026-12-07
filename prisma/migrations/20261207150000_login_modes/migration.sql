-- SmartCAT: dua mode login — verifikasi admin (users.approvedAt) & kupon login (login_coupons).
-- Akun lama dianggap sudah terverifikasi sejak dibuat.

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "accessUntil" TIMESTAMP(3),
ADD COLUMN     "approvedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "login_coupons" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "batch" TEXT NOT NULL,
    "groupId" TEXT,
    "expiresAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "userId" TEXT,
    "redeemedAt" TIMESTAMP(3),
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "login_coupons_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "login_coupons_code_key" ON "login_coupons"("code");

-- CreateIndex
CREATE UNIQUE INDEX "login_coupons_userId_key" ON "login_coupons"("userId");

-- CreateIndex
CREATE INDEX "login_coupons_batch_idx" ON "login_coupons"("batch");

-- AddForeignKey
ALTER TABLE "login_coupons" ADD CONSTRAINT "login_coupons_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "groups"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "login_coupons" ADD CONSTRAINT "login_coupons_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


UPDATE "users" SET "approvedAt" = "createdAt";
