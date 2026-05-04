import { BookingSummary } from "@/components/BookingSummary";
import { BookingShell } from "@/components/FooterlessShell";
import { GuestForm } from "@/components/GuestForm";
import { createReservationAction } from "@/lib/actions";
import { getPublishedRooms, getRoomBySlug, getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ön Rezervasyon"
};

type PreReservationPageProps = {
  searchParams: Promise<{ room?: string }>;
};

export default async function PreReservationPage({ searchParams }: PreReservationPageProps) {
  const params = await searchParams;
  const [settings, rooms] = await Promise.all([getSiteSettings(), getPublishedRooms()]);
  const selectedRoom = (params.room && (await getRoomBySlug(params.room))) || rooms[0];
  const checkIn = new Date("2026-10-12T14:00:00+03:00");
  const checkOut = new Date("2026-10-15T11:00:00+03:00");
  const nights = 3;
  const accommodation = selectedRoom.price * nights;
  const taxes = Math.round((accommodation * settings.taxRatePercent) / 100);

  return (
    <BookingShell title="Ön Rezervasyon">
      <main className="container-frame grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
        <section>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-on-surface md:text-display-lg">
            Müşteri Bilgileri
          </h1>
          <p className="mt-6 font-sans text-body-lg text-on-surface">
            Lütfen ön rezervasyonunuzu tamamlamak için bilgileri doldurun. Rezervasyon kaydı oluşacak ve ödeme
            adımında size özel referans kodu gösterilecek.
          </p>
          <div className="mt-8">
            <GuestForm id="pre-reservation-form" action={createReservationAction} roomSlug={selectedRoom.slug} />
          </div>
        </section>
        <BookingSummary
          room={selectedRoom}
          actionLabel="Rezervasyon Kaydı Oluştur"
          submitFormId="pre-reservation-form"
          summary={{
            checkIn,
            checkOut,
            nights,
            adults: 2,
            children: 0,
            accommodation,
            taxes,
            total: accommodation + taxes
          }}
        />
      </main>
    </BookingShell>
  );
}
