import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";
import { Footer } from "@/components/Footer";
import { iconFor } from "@/components/Icon";
import { ImageFrame } from "@/components/ImageFrame";
import { RoomCard } from "@/components/RoomCard";
import { SiteHeader } from "@/components/SiteHeader";
import { getFeaturedRooms, getPublishedAmenities, getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, featuredRooms, amenities] = await Promise.all([
    getSiteSettings(),
    getFeaturedRooms(3),
    getPublishedAmenities()
  ]);

  return (
    <div className="bg-background text-on-background">
      <SiteHeader />
      <main className="pt-20">
        <section className="container-frame grid gap-10 py-10 md:grid-cols-[0.95fr_1.05fr] md:items-center md:py-14">
          <div className="order-2 md:order-1">
            <p className="label-caps inline-flex items-center gap-2">
              <MapPin size={14} /> {settings.heroEyebrow}
            </p>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl font-semibold leading-[1.05] text-primary md:text-6xl">
              {settings.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl font-sans text-body-lg text-on-surface-variant">{settings.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/odalar" className="button-primary px-7">
                Odaları İncele <ArrowRight size={18} />
              </Link>
              <Link href="/hakkimizda#iletisim" className="button-secondary px-7">
                Konum ve İletişim
              </Link>
            </div>
            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              {["Dağ manzarası", "7/24 resepsiyon", "IBAN ile rezervasyon"].map((item) => (
                <div key={item} className="flex items-center gap-2 border border-outline-variant/30 bg-surface-container-low px-3 py-3 font-sans text-sm">
                  <CheckCircle2 size={16} className="text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <ImageFrame
              src={settings.heroImage}
              alt="Koğ Suit Otel mimari görünüm"
              className="h-[360px] border border-outline-variant/20 md:h-[560px]"
              priority
            />
          </div>
        </section>

        <section className="container-frame -mt-4 md:-mt-8">
          <div className="grid gap-4 border border-outline-variant/30 bg-surface p-4 shadow-ambient md:grid-cols-[1fr_1fr_auto] md:p-6">
            <div className="border-b border-outline-variant/30 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <span className="label-caps">Giriş - Çıkış</span>
              <div className="mt-2 flex items-center gap-2 font-sans text-body-md text-on-surface">
                <CalendarDays size={18} className="text-on-surface-variant" />
                12 Ekim - 15 Ekim
              </div>
            </div>
            <div className="border-b border-outline-variant/30 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <span className="label-caps">Misafirler</span>
              <div className="mt-2 flex items-center gap-2 font-sans text-body-md text-on-surface">
                <Users size={18} className="text-on-surface-variant" />2 Yetişkin, 0 Çocuk
              </div>
            </div>
            <Link href="/odalar" className="button-gold self-center px-8 py-3">
              Müsaitlik Ara
            </Link>
          </div>
        </section>

        <section className="container-frame py-section-gap">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-h2 text-on-surface">{settings.aboutTitle}</h2>
              <p className="mt-6 font-sans text-body-md text-on-surface-variant">{settings.aboutText}</p>
              <Link
                href="/hakkimizda"
                className="mt-8 inline-flex items-center gap-2 border-b border-on-surface pb-1 font-sans text-label-caps uppercase tracking-[0.1em] text-on-surface transition-colors hover:border-secondary hover:text-secondary"
              >
                Hakkımızda Daha Fazla Bilgi <ArrowRight size={16} />
              </Link>
            </div>
            <ImageFrame
              src={settings.aboutImage}
              alt="Koğ Suit Otel lobi iç mekanı"
              className="h-[420px] rounded-lg border border-outline-variant/20 md:h-[500px]"
            />
          </div>
        </section>

        <section className="bg-surface-container-low py-section-gap">
          <div className="container-frame">
            <div className="mb-12 flex items-end justify-between gap-6">
              <h2 className="font-serif text-h2 text-on-surface">Öne Çıkan Odalar</h2>
              <Link
                href="/odalar"
                className="hidden items-center gap-2 font-sans text-label-caps uppercase tracking-[0.1em] text-on-surface-variant transition-colors hover:text-primary md:inline-flex"
              >
                Tüm Odaları Gör <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {featuredRooms.map((room) => (
                <RoomCard key={room.slug} room={room} />
              ))}
            </div>
          </div>
        </section>

        <section id="imkanlar" className="container-frame py-section-gap">
          <h2 className="text-center font-serif text-h2 text-on-surface">Temel Özellikler</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            {amenities.map((amenity) => {
              const Icon = iconFor(amenity.icon);
              return (
                <article
                  key={amenity.id}
                  className="rounded border border-outline-variant/20 bg-surface-container-lowest p-6 text-center transition-shadow hover:shadow-sm"
                >
                  <Icon className="mx-auto text-on-surface-variant" size={34} />
                  <h3 className="mt-4 font-sans text-body-lg text-on-surface">{amenity.title}</h3>
                  <p className="mt-2 font-sans text-body-sm text-on-surface-variant">{amenity.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
