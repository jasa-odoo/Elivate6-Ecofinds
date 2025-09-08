-- CreateTable
CREATE TABLE "public"."User" (
    "uid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "phone" TEXT,
    "image" TEXT,
    "address" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "public"."Listing" (
    "pid" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "productTitle" TEXT,
    "productCategory" TEXT,
    "productDescription" TEXT,
    "price" DOUBLE PRECISION,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "condition" TEXT,
    "yearOfManufacture" INTEGER,
    "brand" TEXT,
    "model" TEXT,
    "dimensions" TEXT,
    "weight" DOUBLE PRECISION,
    "material" TEXT,
    "color" TEXT,
    "originalPackaging" BOOLEAN NOT NULL DEFAULT false,
    "manualIncluded" BOOLEAN NOT NULL DEFAULT false,
    "workingConditionDesc" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "image" TEXT NOT NULL,

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("pid")
);

-- CreateTable
CREATE TABLE "public"."Cart" (
    "cid" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "pid" TEXT NOT NULL,
    "cartQuantity" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Cart_pkey" PRIMARY KEY ("cid")
);

-- CreateTable
CREATE TABLE "public"."Purchase" (
    "cid" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "pid" TEXT NOT NULL,

    CONSTRAINT "Purchase_pkey" PRIMARY KEY ("cid")
);

-- CreateTable
CREATE TABLE "public"."keyword" (
    "kid" TEXT NOT NULL,
    "keyword" TEXT NOT NULL,
    "pid" TEXT NOT NULL,

    CONSTRAINT "keyword_pkey" PRIMARY KEY ("kid")
);

-- CreateTable
CREATE TABLE "public"."user" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "Phone" TEXT,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "public"."user"("email");

-- AddForeignKey
ALTER TABLE "public"."Listing" ADD CONSTRAINT "Listing_uid_fkey" FOREIGN KEY ("uid") REFERENCES "public"."User"("uid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Cart" ADD CONSTRAINT "Cart_pid_fkey" FOREIGN KEY ("pid") REFERENCES "public"."Listing"("pid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Cart" ADD CONSTRAINT "Cart_uid_fkey" FOREIGN KEY ("uid") REFERENCES "public"."User"("uid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Purchase" ADD CONSTRAINT "Purchase_pid_fkey" FOREIGN KEY ("pid") REFERENCES "public"."Listing"("pid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Purchase" ADD CONSTRAINT "Purchase_uid_fkey" FOREIGN KEY ("uid") REFERENCES "public"."User"("uid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."keyword" ADD CONSTRAINT "keyword_pid_fkey" FOREIGN KEY ("pid") REFERENCES "public"."Listing"("pid") ON DELETE RESTRICT ON UPDATE CASCADE;
