import type { Amenity, Room, SiteSetting } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { defaultAmenities, defaultRooms, defaultSiteSettings, type PublicRoom } from "@/lib/hotel-data";

export type PublicAmenity = Pick<Amenity, "id" | "title" | "text" | "icon" | "sortOrder" | "isPublished">;

export async function getSiteSettings(): Promise<SiteSetting> {
  try {
    return await prisma.siteSetting.upsert({
      where: { id: "main" },
      update: {},
      create: defaultSiteSettings
    });
  } catch {
    return {
      ...defaultSiteSettings,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }
}

export async function getPublishedRooms(): Promise<PublicRoom[]> {
  try {
    const rooms = await prisma.room.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
    });

    return rooms.length ? rooms : defaultRooms;
  } catch {
    return defaultRooms;
  }
}

export async function getFeaturedRooms(limit = 3): Promise<PublicRoom[]> {
  const rooms = await getPublishedRooms();
  return rooms.filter((room) => room.isFeatured).slice(0, limit);
}

export async function getRoomBySlug(slug: string): Promise<PublicRoom | null> {
  try {
    const room = await prisma.room.findUnique({ where: { slug } });
    if (room?.isPublished) {
      return room;
    }
  } catch {
    return defaultRooms.find((room) => room.slug === slug) ?? null;
  }

  return defaultRooms.find((room) => room.slug === slug) ?? null;
}

export async function getPublishedAmenities(): Promise<PublicAmenity[]> {
  try {
    const amenities = await prisma.amenity.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
    });

    return amenities.length ? amenities : defaultAmenities.map((item, index) => ({ ...item, id: `fallback-${index}` }));
  } catch {
    return defaultAmenities.map((item, index) => ({ ...item, id: `fallback-${index}` }));
  }
}

export async function getAdminOverview() {
  const [roomCount, publishedRoomCount, reservationCount, pendingReservationCount, revenueTotal, latestReservations] =
    await Promise.all([
      prisma.room.count(),
      prisma.room.count({ where: { isPublished: true } }),
      prisma.reservation.count(),
      prisma.reservation.count({ where: { status: "PENDING" } }),
      prisma.reservation.aggregate({ _sum: { total: true } }),
      prisma.reservation.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        include: { room: true }
      })
    ]);

  return {
    roomCount,
    publishedRoomCount,
    reservationCount,
    pendingReservationCount,
    revenueTotal: revenueTotal._sum.total ?? 0,
    latestReservations
  };
}

export async function getAdminRooms(): Promise<Room[]> {
  return prisma.room.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
  });
}
