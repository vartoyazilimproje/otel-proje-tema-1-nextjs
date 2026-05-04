import { Client } from "pg";
import { readFileSync } from "node:fs";

function readDatabaseUrl() {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const env = readFileSync(".env", "utf8");
  const line = env
    .split(/\r?\n/)
    .map((item) => item.trim())
    .find((item) => item.startsWith("DATABASE_URL="));

  return line?.replace("DATABASE_URL=", "").replace(/^"|"$/g, "");
}

async function main() {
  const client = new Client({
    connectionString: readDatabaseUrl()
  });

  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS "Room" (
      "id" TEXT PRIMARY KEY,
      "slug" TEXT NOT NULL UNIQUE,
      "name" TEXT NOT NULL,
      "detailName" TEXT NOT NULL,
      "short" TEXT NOT NULL,
      "description" TEXT NOT NULL,
      "price" INTEGER NOT NULL,
      "size" TEXT NOT NULL,
      "bed" TEXT NOT NULL,
      "view" TEXT NOT NULL,
      "roomNo" TEXT NOT NULL,
      "guests" TEXT NOT NULL,
      "capacity" INTEGER NOT NULL DEFAULT 2,
      "floorOptions" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
      "image" TEXT NOT NULL,
      "galleryImage" TEXT,
      "isFeatured" BOOLEAN NOT NULL DEFAULT false,
      "isPublished" BOOLEAN NOT NULL DEFAULT true,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "Amenity" (
      "id" TEXT PRIMARY KEY,
      "title" TEXT NOT NULL,
      "text" TEXT NOT NULL,
      "icon" TEXT NOT NULL,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "isPublished" BOOLEAN NOT NULL DEFAULT true,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "SiteSetting" (
      "id" TEXT PRIMARY KEY DEFAULT 'main',
      "hotelName" TEXT NOT NULL DEFAULT 'Koğ Suit Otel',
      "heroTitle" TEXT NOT NULL,
      "heroSubtitle" TEXT NOT NULL,
      "heroEyebrow" TEXT NOT NULL,
      "heroImage" TEXT NOT NULL,
      "aboutTitle" TEXT NOT NULL,
      "aboutText" TEXT NOT NULL,
      "aboutImage" TEXT NOT NULL,
      "address" TEXT NOT NULL,
      "phone" TEXT NOT NULL,
      "email" TEXT NOT NULL,
      "whatsapp" TEXT NOT NULL,
      "mapImage" TEXT NOT NULL,
      "ibanBank" TEXT NOT NULL,
      "ibanReceiver" TEXT NOT NULL,
      "iban" TEXT NOT NULL,
      "taxRatePercent" INTEGER NOT NULL DEFAULT 8,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "Reservation" (
      "id" TEXT PRIMARY KEY,
      "reference" TEXT NOT NULL UNIQUE,
      "status" TEXT NOT NULL DEFAULT 'PENDING',
      "roomId" TEXT,
      "roomName" TEXT NOT NULL,
      "roomNo" TEXT NOT NULL,
      "firstName" TEXT NOT NULL,
      "lastName" TEXT NOT NULL,
      "tcId" TEXT NOT NULL,
      "phone" TEXT NOT NULL,
      "email" TEXT NOT NULL,
      "checkIn" TIMESTAMP(3) NOT NULL,
      "checkOut" TIMESTAMP(3) NOT NULL,
      "adults" INTEGER NOT NULL DEFAULT 2,
      "children" INTEGER NOT NULL DEFAULT 0,
      "nights" INTEGER NOT NULL,
      "accommodation" INTEGER NOT NULL,
      "taxes" INTEGER NOT NULL,
      "total" INTEGER NOT NULL,
      "paymentMethod" TEXT NOT NULL DEFAULT 'IBAN',
      "paymentNote" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "Reservation_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE SET NULL ON UPDATE CASCADE
    );
  `);

  await client.query(`CREATE INDEX IF NOT EXISTS "Reservation_status_idx" ON "Reservation" ("status");`);
  await client.end();
  console.log("PostgreSQL tables are ready.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
