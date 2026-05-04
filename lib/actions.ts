"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createReservationReference, defaultSiteSettings } from "@/lib/hotel-data";
import { prisma } from "@/lib/prisma";

const roomSchema = z.object({
  slug: z.string().min(2),
  name: z.string().min(2),
  detailName: z.string().min(2),
  short: z.string().min(10),
  description: z.string().min(10),
  price: z.coerce.number().int().positive(),
  size: z.string().min(2),
  bed: z.string().min(2),
  view: z.string().min(2),
  roomNo: z.string().min(1),
  guests: z.string().min(2),
  capacity: z.coerce.number().int().min(1),
  floorOptions: z.string().min(1),
  image: z.string().url(),
  galleryImage: z.string().optional(),
  sortOrder: z.coerce.number().int().default(0),
  isFeatured: z.coerce.boolean().default(false),
  isPublished: z.coerce.boolean().default(false)
});

const amenitySchema = z.object({
  title: z.string().min(2),
  text: z.string().min(4),
  icon: z.string().min(2),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.coerce.boolean().default(false)
});

const settingSchema = z.object({
  hotelName: z.string().min(2),
  heroEyebrow: z.string().min(2),
  heroTitle: z.string().min(2),
  heroSubtitle: z.string().min(10),
  heroImage: z.string().url(),
  aboutTitle: z.string().min(2),
  aboutText: z.string().min(10),
  aboutImage: z.string().url(),
  address: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email(),
  whatsapp: z.string().min(8),
  mapImage: z.string().url(),
  ibanBank: z.string().min(2),
  ibanReceiver: z.string().min(2),
  iban: z.string().min(10),
  taxRatePercent: z.coerce.number().int().min(0).max(30)
});

const reservationSchema = z.object({
  roomSlug: z.string().min(2),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  tcId: z.string().min(11).max(11),
  phone: z.string().min(10),
  email: z.string().email(),
  checkIn: z.coerce.date(),
  checkOut: z.coerce.date(),
  adults: z.coerce.number().int().min(1).default(2),
  children: z.coerce.number().int().min(0).default(0)
});

function parseRoom(formData: FormData) {
  const data = roomSchema.parse(Object.fromEntries(formData));
  return {
    ...data,
    floorOptions: data.floorOptions
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    galleryImage: data.galleryImage || null,
    isFeatured: formData.get("isFeatured") === "on",
    isPublished: formData.get("isPublished") === "on"
  };
}

export async function createRoomAction(formData: FormData) {
  const data = parseRoom(formData);
  await prisma.room.create({ data });
  revalidatePath("/");
  revalidatePath("/odalar");
  revalidatePath("/admin/odalar");
  redirect("/admin/odalar");
}

export async function updateRoomAction(id: string, formData: FormData) {
  const data = parseRoom(formData);
  await prisma.room.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath("/odalar");
  revalidatePath(`/odalar/${data.slug}`);
  revalidatePath("/admin/odalar");
  redirect("/admin/odalar");
}

export async function deleteRoomAction(id: string) {
  await prisma.room.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/odalar");
  revalidatePath("/admin/odalar");
}

export async function createAmenityAction(formData: FormData) {
  const data = amenitySchema.parse({
    ...Object.fromEntries(formData),
    isPublished: formData.get("isPublished") === "on"
  });
  await prisma.amenity.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/olanaklar");
  redirect("/admin/olanaklar");
}

export async function updateAmenityAction(id: string, formData: FormData) {
  const data = amenitySchema.parse({
    ...Object.fromEntries(formData),
    isPublished: formData.get("isPublished") === "on"
  });
  await prisma.amenity.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath("/admin/olanaklar");
  redirect("/admin/olanaklar");
}

export async function deleteAmenityAction(id: string) {
  await prisma.amenity.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/olanaklar");
}

export async function updateSettingsAction(formData: FormData) {
  const data = settingSchema.parse(Object.fromEntries(formData));
  await prisma.siteSetting.upsert({
    where: { id: "main" },
    update: data,
    create: { ...defaultSiteSettings, ...data }
  });
  revalidatePath("/");
  revalidatePath("/hakkimizda");
  revalidatePath("/admin/ayarlar");
  redirect("/admin/ayarlar");
}

export async function createReservationAction(formData: FormData) {
  const data = reservationSchema.parse(Object.fromEntries(formData));
  const room = await prisma.room.findUnique({ where: { slug: data.roomSlug } });

  if (!room) {
    throw new Error("Seçilen oda bulunamadı.");
  }

  const nights = Math.max(1, Math.ceil((data.checkOut.getTime() - data.checkIn.getTime()) / 86_400_000));
  const settings = await prisma.siteSetting.findUnique({ where: { id: "main" } });
  const accommodation = room.price * nights;
  const taxes = Math.round((accommodation * (settings?.taxRatePercent ?? 8)) / 100);
  const reference = createReservationReference();

  await prisma.reservation.create({
    data: {
      reference,
      roomId: room.id,
      roomName: room.name,
      roomNo: room.roomNo,
      firstName: data.firstName,
      lastName: data.lastName,
      tcId: data.tcId,
      phone: data.phone,
      email: data.email,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      adults: data.adults,
      children: data.children,
      nights,
      accommodation,
      taxes,
      total: accommodation + taxes
    }
  });

  revalidatePath("/admin/rezervasyonlar");
  redirect(`/rezervasyon?ref=${reference}`);
}

export async function updateReservationStatusAction(id: string, formData: FormData) {
  const status = z.string().min(2).parse(formData.get("status"));
  await prisma.reservation.update({ where: { id }, data: { status } });
  revalidatePath("/admin/rezervasyonlar");
}

export async function deleteReservationAction(id: string) {
  await prisma.reservation.delete({ where: { id } });
  revalidatePath("/admin/rezervasyonlar");
  revalidatePath("/admin");
}
