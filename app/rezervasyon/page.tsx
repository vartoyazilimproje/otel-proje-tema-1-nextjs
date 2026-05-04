import Link from "next/link";
import { Copy, Info } from "lucide-react";
import { BookingSummary } from "@/components/BookingSummary";
import { BookingShell } from "@/components/FooterlessShell";
import { getPublishedRooms, getSiteSettings } from "@/lib/data";
import { defaultRooms, type PublicRoom } from "@/lib/hotel-data";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Rezervasyon ve Ödeme"
};

type ReservationPageProps = {
  searchParams: Promise<{ ref?: string }>;
};

export default async function ReservationPage({ searchParams }: ReservationPageProps) {
  const params = await searchParams;
  const [settings, rooms] = await Promise.all([getSiteSettings(), getPublishedRooms()]);
  const reservation = params.ref
    ? await prisma.reservation.findUnique({ where: { reference: params.ref }, include: { room: true } })
    : null;

  const fallbackRoom = rooms[0] ?? defaultRooms[0];
  const room: PublicRoom = reservation?.room
    ? {
        ...reservation.room,
        galleryImage: reservation.room.galleryImage,
        floorOptions: reservation.room.floorOptions
      }
    : fallbackRoom;

  const summary = reservation
    ? {
        reference: reservation.reference,
        checkIn: reservation.checkIn,
        checkOut: reservation.checkOut,
        nights: reservation.nights,
        adults: reservation.adults,
        children: reservation.children,
        accommodation: reservation.accommodation,
        taxes: reservation.taxes,
        total: reservation.total
      }
    : {
        checkIn: new Date("2026-10-12T14:00:00+03:00"),
        checkOut: new Date("2026-10-15T11:00:00+03:00"),
        nights: 3,
        adults: 2,
        children: 0,
        accommodation: fallbackRoom.price * 3,
        taxes: Math.round((fallbackRoom.price * 3 * settings.taxRatePercent) / 100),
        total: fallbackRoom.price * 3 + Math.round((fallbackRoom.price * 3 * settings.taxRatePercent) / 100)
      };

  return (
    <BookingShell title="Rezervasyon">
      <main className="container-frame grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
        <section className="space-y-10">
          <div>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-on-surface md:text-display-lg">
              Rezervasyon & Ödeme
            </h1>
            <p className="mt-6 font-sans text-body-lg text-on-surface">
              Rezervasyonunuz kaydedildi. Ödeme açıklamasına referans kodunu yazarak IBAN transferi yapabilirsiniz.
            </p>
            {!reservation && (
              <p className="mt-5 rounded border border-outline-variant/40 bg-surface-container-low p-4 font-sans text-sm text-on-surface-variant">
                Henüz referanslı bir rezervasyon seçilmedi. Önce{" "}
                <Link href="/on-rezervasyon" className="text-primary underline underline-offset-4">
                  ön rezervasyon
                </Link>{" "}
                oluşturabilirsiniz.
              </p>
            )}
          </div>

          <section>
            <h2 className="font-serif text-h2 text-on-surface">Ödeme Bölümü</h2>
            <div className="mt-8 border border-outline-variant/30 bg-surface-container p-6 md:p-8">
              <h3 className="font-serif text-h3 text-on-surface">IBAN ile Ödeme</h3>
              <p className="mt-3 font-sans text-body-md text-on-surface">
                Lütfen rezervasyon tutarını aşağıdaki hesaba transfer ediniz. İşleminizin onaylanması için açıklama
                kısmına referans kodunu yazmayı unutmayınız.
              </p>

              <div className="mt-8 border border-outline-variant/25 bg-surface p-6">
                <dl className="space-y-5 font-sans text-body-md">
                  <div className="flex items-center justify-between gap-6 border-b border-outline-variant/20 pb-5">
                    <dt className="label-caps">Banka</dt>
                    <dd>{settings.ibanBank}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-6 border-b border-outline-variant/20 pb-5">
                    <dt className="label-caps">Alıcı Adı</dt>
                    <dd>{settings.ibanReceiver}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-6 border-b border-outline-variant/20 pb-5">
                    <dt className="label-caps">IBAN</dt>
                    <dd className="flex items-center gap-3 text-right">
                      {settings.iban}
                      <button aria-label="IBAN Kopyala" className="text-secondary transition-colors hover:text-primary">
                        <Copy size={20} />
                      </button>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-6">
                    <dt className="label-caps">Referans Kodu</dt>
                    <dd className="flex items-center gap-3 font-semibold tracking-[0.16em] text-secondary">
                      {reservation?.reference ?? "ÖN-REZERVASYON-GEREKLİ"}
                      <button aria-label="Referans Kodu Kopyala" className="transition-colors hover:text-primary">
                        <Copy size={20} />
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-8 flex gap-3 border-l-2 border-secondary bg-surface-container-high p-5 font-sans text-body-sm text-on-surface-variant">
                <Info className="mt-0.5 shrink-0 text-secondary" size={20} />
                Ödemeniz hesabımıza geçtikten sonra rezervasyon onayınız belirttiğiniz e-posta adresine gönderilecektir.
              </p>
            </div>
          </section>
        </section>
        <BookingSummary room={room} actionLabel="Admin Panelde Takip Et" actionHref="/admin/rezervasyonlar" summary={summary} />
      </main>
    </BookingShell>
  );
}
