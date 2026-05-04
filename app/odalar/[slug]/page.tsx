import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BedDouble, CalendarDays, ChevronRight, Users } from "lucide-react";
import { Footer } from "@/components/Footer";
import { iconFor } from "@/components/Icon";
import { ImageFrame } from "@/components/ImageFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { getRoomBySlug } from "@/lib/data";
import { formatPrice, images, roomAmenities } from "@/lib/hotel-data";

export const dynamic = "force-dynamic";

type RoomDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);

  return {
    title: room?.detailName ?? "Oda Detayı"
  };
}

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const estimatedTotal = room.price * 3;

  return (
    <div className="bg-background">
      <SiteHeader active="odalar" />
      <main className="container-frame pt-[116px]">
        <nav className="mb-8 flex items-center gap-3 font-sans text-body-sm text-on-surface-variant">
          <Link href="/">Ana Sayfa</Link>
          <ChevronRight size={14} />
          <Link href="/odalar">Odalar</Link>
          <ChevronRight size={14} />
          <span className="text-on-surface">{room.detailName}</span>
        </nav>

        <section className="grid gap-2 lg:grid-cols-[2fr_1fr]">
          <ImageFrame
            src={room.galleryImage ?? room.image}
            alt={room.detailName}
            className="h-[420px] border border-outline-variant/20 md:h-[640px]"
            priority
          />
          <div className="grid gap-2">
            <ImageFrame src={images.bath} alt="Suit banyo görünümü" className="h-[280px] border border-outline-variant/20 md:h-[318px]" />
            <ImageFrame src={images.sitting} alt="Suit oturma alanı" className="h-[280px] border border-outline-variant/20 md:h-[318px]" />
          </div>
        </section>

        <section className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <div>
            <h1 className="font-serif text-h1 text-on-surface">{room.detailName}</h1>
            <div className="mt-6 flex flex-wrap gap-6 border-b border-outline-variant/35 pb-8 font-sans text-body-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-2">
                <BedDouble size={18} /> {room.bed}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users size={18} /> {room.guests}
              </span>
              <span className="inline-flex items-center gap-2">{room.size}</span>
            </div>

            <div className="mt-8 space-y-5 font-sans text-body-md text-on-surface-variant">
              <h2 className="font-serif text-h3 text-on-surface">Oda Hakkında</h2>
              <p>
                Bu oda, Varto&apos;nun dağ ve vadi dokusunu iç mekana dingin bir fon olarak taşır. Geniş pencerelerden
                süzülen doğal ışık, odanın toprak tonlarındaki renk paletini ve özenle seçilmiş rafine detaylarını öne
                çıkarır.
              </p>
              <p>{room.description}</p>
            </div>

            <div className="mt-10 border-y border-outline-variant/35 py-10">
              <h2 className="font-serif text-h3 text-on-surface">Oda İmkanları</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {roomAmenities.map((amenity) => {
                  const Icon = iconFor(amenity.icon);
                  return (
                    <span key={amenity.label} className="inline-flex items-center gap-3 font-sans text-body-sm text-on-surface-variant">
                      <Icon size={19} />
                      {amenity.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-h3 text-on-surface">Oda Numarası Seçimi</h2>
                <span className="rounded-full bg-secondary-container px-4 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-on-secondary-container">
                  Boş Odalar
                </span>
              </div>
              <p className="mt-5 font-sans text-body-sm text-on-surface-variant">
                Konaklamak istediğiniz spesifik odayı seçebilirsiniz. Her odanın manzarası ufak farklılıklar gösterebilir.
              </p>
              <div className="mt-6 flex gap-4">
                {room.floorOptions.map((option, index) => (
                  <button
                    key={option}
                    className={`h-[64px] w-[76px] border font-serif text-xl transition-colors ${
                      index === 0
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline-variant bg-surface text-primary hover:bg-surface-container"
                    }`}
                  >
                    {option}
                    <span className="block font-sans text-[11px] uppercase tracking-[0.08em]">
                      {index < 2 ? "1. Kat" : "2. Kat"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="sticky top-28 border border-outline-variant/40 bg-surface p-6 shadow-ambient">
            <div className="font-serif text-h2 text-primary">
              {formatPrice(room.price)}
              <span className="ml-2 font-sans text-body-sm font-normal text-on-surface-variant">/ gece</span>
            </div>
            <div className="mt-6 space-y-3 border-t border-outline-variant/30 pt-5">
              <div className="border border-outline-variant/30 bg-surface-container-lowest p-4">
                <span className="label-caps block">Giriş - Çıkış</span>
                <div className="mt-2 flex items-center justify-between font-sans text-body-sm">
                  12 Eki 2026 - 15 Eki 2026
                  <CalendarDays size={18} />
                </div>
              </div>
              <div className="border border-outline-variant/30 bg-surface-container-lowest p-4">
                <span className="label-caps block">Misafir</span>
                <div className="mt-2 flex items-center justify-between font-sans text-body-sm">
                  {room.guests}
                  <Users size={18} />
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-between font-sans text-body-md">
              <span>3 Gece Tahmini</span>
              <span>{formatPrice(estimatedTotal)}</span>
            </div>
            <Link
              href={`/on-rezervasyon?room=${room.slug}`}
              className="button-primary mt-8 w-full py-4 text-label-caps uppercase tracking-[0.1em]"
            >
              Ön Rezervasyon Yap <ArrowRight size={18} />
            </Link>
            <p className="mt-4 text-center font-sans text-body-sm text-on-surface-variant">Henüz ödeme alınmayacaktır.</p>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
