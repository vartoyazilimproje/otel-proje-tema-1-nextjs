import Link from "next/link";
import { Edit3, Trash2 } from "lucide-react";
import { deleteAmenityAction } from "@/lib/actions";
import { iconFor } from "@/components/Icon";
import { prisma } from "@/lib/prisma";

export default async function AdminAmenitiesPage() {
  const amenities = await prisma.amenity.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <section className="rounded border border-outline-variant/40 bg-surface p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-caps">CRUD</p>
          <h2 className="font-serif text-h2 text-primary">Olanaklar</h2>
        </div>
        <Link href="/admin/olanaklar/yeni" className="button-primary px-5 py-2">
          Yeni Olanak Ekle
        </Link>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {amenities.map((amenity) => {
          const Icon = iconFor(amenity.icon);
          return (
            <article key={amenity.id} className="rounded border border-outline-variant/35 bg-surface-container-lowest p-5">
              <Icon size={24} className="text-secondary" />
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-h3 text-primary">{amenity.title}</h3>
                  <p className="mt-2 font-sans text-sm text-on-surface-variant">{amenity.text}</p>
                  <p className="mt-3 font-sans text-xs uppercase tracking-[0.1em] text-on-surface-variant">
                    {amenity.icon} · {amenity.isPublished ? "Yayında" : "Taslak"}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                <Link href={`/admin/olanaklar/${amenity.id}`} className="button-secondary px-3 py-2">
                  <Edit3 size={15} /> Düzenle
                </Link>
                <form action={deleteAmenityAction.bind(null, amenity.id)}>
                  <button className="button-secondary px-3 py-2 text-red-700" type="submit">
                    <Trash2 size={15} /> Sil
                  </button>
                </form>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
