import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { ImageFrame } from "@/components/ImageFrame";
import { formatPrice, type PublicRoom } from "@/lib/hotel-data";

type SummaryData = {
  reference?: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  adults: number;
  children: number;
  accommodation: number;
  taxes: number;
  total: number;
};

type BookingSummaryProps = {
  room: PublicRoom;
  summary: SummaryData;
  actionLabel: string;
  actionHref?: string;
  submitFormId?: string;
};

function formatDate(value: Date) {
  return value.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

export function BookingSummary({ room, summary, actionLabel, actionHref = "/rezervasyon", submitFormId }: BookingSummaryProps) {
  const guests = `${summary.adults} Yetişkin${summary.children ? `, ${summary.children} Çocuk` : ""}`;

  return (
    <aside className="border border-outline-variant/40 bg-surface p-6 shadow-ambient md:p-8">
      <h2 className="border-b border-outline-variant/40 pb-5 font-serif text-h2 text-on-surface">Rezervasyon Özeti</h2>
      <ImageFrame src={room.image} alt={`${room.name} görseli`} className="mt-7 h-[246px] w-full" />

      <div className="mt-8 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-sans text-xl font-semibold text-primary">{room.name}</h3>
          <p className="mt-1 font-sans text-body-sm text-on-surface">Oda No: {room.roomNo}</p>
        </div>
        <span className="rounded bg-secondary-container px-3 py-1 font-sans text-label-caps uppercase tracking-[0.1em] text-on-secondary-container">
          {guests}
        </span>
      </div>

      {summary.reference && (
        <p className="mt-5 rounded border border-secondary-container bg-secondary-container/40 px-4 py-3 font-sans text-sm text-on-surface">
          Referans kodunuz: <strong>{summary.reference}</strong>
        </p>
      )}

      <dl className="mt-6 space-y-4 border-y border-outline-variant/25 py-5 font-sans text-body-sm text-on-surface md:text-body-md">
        <div className="flex justify-between gap-6">
          <dt>Giriş</dt>
          <dd className="text-right">{formatDate(summary.checkIn)}</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt>Çıkış</dt>
          <dd className="text-right">{formatDate(summary.checkOut)}</dd>
        </div>
        <div className="flex justify-between gap-6 border-t border-outline-variant/20 pt-4">
          <dt>Süre</dt>
          <dd>{summary.nights} Gece</dd>
        </div>
      </dl>

      <dl className="mt-5 space-y-3 border-b border-outline-variant/25 pb-6 font-sans text-body-md">
        <div className="flex justify-between gap-6">
          <dt>Konaklama Bedeli</dt>
          <dd>{formatPrice(summary.accommodation)}</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt>Vergiler & Harçlar</dt>
          <dd>{formatPrice(summary.taxes)}</dd>
        </div>
      </dl>

      <div className="mt-6 flex items-baseline justify-between gap-6">
        <span className="font-serif text-h2 text-primary">Toplam</span>
        <span className="font-serif text-3xl font-semibold text-primary">{formatPrice(summary.total)}</span>
      </div>

      {submitFormId ? (
        <button form={submitFormId} className="button-gold mt-8 w-full py-4 text-base" type="submit">
          {actionLabel}
          <ArrowRight size={20} />
        </button>
      ) : (
        <Link href={actionHref} className="button-gold mt-8 w-full py-4 text-base">
          {actionLabel}
          <ArrowRight size={20} />
        </Link>
      )}

      <p className="mt-5 flex items-start gap-2 font-sans text-body-sm text-on-surface-variant">
        <LockKeyhole className="mt-0.5 shrink-0" size={16} />
        Kişisel bilgileriniz 256-bit SSL ile şifrelenmektedir.
      </p>
    </aside>
  );
}
