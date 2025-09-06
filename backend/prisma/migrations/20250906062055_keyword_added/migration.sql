/*
  Warnings:

  - Added the required column `image` to the `Listing` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Listing" ADD COLUMN     "image" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "public"."keyword" (
    "kid" TEXT NOT NULL,
    "keyword" TEXT NOT NULL,
    "pid" TEXT NOT NULL,

    CONSTRAINT "keyword_pkey" PRIMARY KEY ("kid")
);

-- AddForeignKey
ALTER TABLE "public"."keyword" ADD CONSTRAINT "keyword_pid_fkey" FOREIGN KEY ("pid") REFERENCES "public"."Listing"("pid") ON DELETE RESTRICT ON UPDATE CASCADE;
