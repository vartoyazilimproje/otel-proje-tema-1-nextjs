import Link from "next/link";
import { Edit3, Trash2 } from "lucide-react";
import { deleteRoomAction } from "@/lib/actions";
import { getAdminRooms } from "@/lib/data";
import { formatPrice } from "@/lib/hotel-data";

export default async function AdminRoomsPage() {
  const rooms = await getAdminRooms();

  return (
    <section className="rounded border border-outline-variant/40 bg-surface p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-caps">CRUD</p>
          <h2 className="font-serif text-h2 text-primary">Odalar</h2>
        </div>
        <Link href="/admin/odalar/yeni" className="button-primary px-5 py-2">
          Yeni Oda Ekle
        </Link>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[900px] text-left font-sans text-sm">
          <thead className="border-b border-outline-variant/40 text-on-surface-variant">
            <tr>
              <th className="py-3">Sıra</th>
              <th>Oda</th>
              <th>Slug</th>
              <th>Durum</th>
              <th>Öne Çıkan</th>
              <th className="text-right">Fiyat</th>
              <th className="text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="border-b border-outline-variant/20">
                <td className="py-4">{room.sortOrder}</td>
                <td>
                  <div className="font-medium text-primary">{room.name}</div>
                  <div className="text-on-surface-variant">{room.size} · {room.bed}</div>
                </td>
                <td>{room.slug}</td>
                <td>{room.isPublished ? "Yayında" : "Taslak"}</td>
                <td>{room.isFeatured ? "Evet" : "Hayır"}</td>
                <td className="text-right">{formatPrice(room.price)}</td>
                <td>
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/odalar/${room.id}`} className="button-secondary px-3 py-2">
                      <Edit3 size={15} /> Düzenle
                    </Link>
                    <form action={deleteRoomAction.bind(null, room.id)}>
                      <button className="button-secondary px-3 py-2 text-red-700" type="submit">
                        <Trash2 size={15} /> Sil
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
