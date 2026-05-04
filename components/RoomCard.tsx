import Link from "next/link";
import { BedDouble, Building2, Mountain, Ruler } from "lucide-react";
import { ImageFrame } from "@/components/ImageFrame";
import { formatPrice, type PublicRoom } from "@/lib/hotel-data";

type RoomCardProps = {
  room: PublicRoom;
};

export function RoomCard({ room }: RoomCardProps) {
  const ViewIcon = room.view === "Avlu" ? Building2 : Mountain;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded border border-outline-variant bg-surface transition-shadow duration-500 hover:shadow-ambient">
      <ImageFrame
        src={room.image}
        alt={`${room.name} oda görseli`}
        className="h-[320px] w-full md:h-[400px]"
        imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-serif text-h2 text-primary">{room.name}</h2>
          <div className="shrink-0 text-right">
            <span className="block font-serif text-h3 text-primary">{formatPrice(room.price)}</span>
            <span className="font-sans text-body-sm text-on-surface-variant">gecelik</span>
          </div>
        </div>
        <p className="mb-6 flex-1 font-sans text-body-sm text-on-surface-variant md:text-body-md">{room.short}</p>

        <div className="mb-8 flex flex-wrap gap-5 border-y border-surface-container-high py-4 font-sans text-body-sm text-on-surface">
          <span className="inline-flex items-center gap-2">
            <Ruler size={16} /> {room.size}
          </span>
          <span className="inline-flex items-center gap-2">
            <BedDouble size={16} /> {room.bed}
          </span>
          <span className="inline-flex items-center gap-2">
            <ViewIcon size={16} /> {room.view}
          </span>
        </div>

        <div className="mt-auto grid gap-3 sm:grid-cols-2">
          <Link href={`/odalar/${room.slug}`} className="button-secondary">
            Detaylar
          </Link>
          <Link href={`/on-rezervasyon?room=${room.slug}`} className="button-gold text-label-caps uppercase tracking-[0.1em]">
            Rezervasyon Yap
          </Link>
        </div>
      </div>
    </article>
  );
}
