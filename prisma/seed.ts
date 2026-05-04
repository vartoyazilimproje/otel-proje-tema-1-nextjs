import { PrismaClient } from "@prisma/client";
import { defaultAmenities, defaultRooms, defaultSiteSettings } from "../lib/hotel-data";

const prisma = new PrismaClient();

async function main() {
  await prisma.siteSetting.upsert({
    where: { id: "main" },
    update: defaultSiteSettings,
    create: defaultSiteSettings
  });

  for (const room of defaultRooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: room,
      create: room
    });
  }

  for (const amenity of defaultAmenities) {
    const existing = await prisma.amenity.findFirst({ where: { title: amenity.title } });
    if (existing) {
      await prisma.amenity.update({ where: { id: existing.id }, data: amenity });
    } else {
      await prisma.amenity.create({ data: amenity });
    }
  }

  const premium = await prisma.room.findUnique({ where: { slug: "premium-dag-manzarali-suit" } });
  if (premium) {
    await prisma.reservation.upsert({
      where: { reference: "KOG-8X92M" },
      update: {},
      create: {
        reference: "KOG-8X92M",
        status: "PENDING",
        roomId: premium.id,
        roomName: premium.name,
        roomNo: premium.roomNo,
        firstName: "Demo",
        lastName: "Misafir",
        tcId: "11111111111",
        phone: "+90 555 123 45 67",
        email: "misafir@example.com",
        checkIn: new Date("2026-10-12T14:00:00+03:00"),
        checkOut: new Date("2026-10-15T11:00:00+03:00"),
        adults: 2,
        children: 0,
        nights: 3,
        accommodation: 12500,
        taxes: 1000,
        total: 13500,
        paymentMethod: "IBAN",
        paymentNote: "Seed rezervasyon kaydı"
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
