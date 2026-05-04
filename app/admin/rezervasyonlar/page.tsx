import { Trash2 } from "lucide-react";
import { deleteReservationAction, updateReservationStatusAction } from "@/lib/actions";
import { formatPrice } from "@/lib/hotel-data";
import { prisma } from "@/lib/prisma";

const statuses = ["PENDING", "CONFIRMED", "PAID", "CANCELLED"];

export default async function AdminReservationsPage() {
  const reservations = await prisma.reservation.findMany({
    orderBy: { createdAt: "desc" },
    include: { room: true }
  });

  return (
    <section className="rounded border border-outline-variant/40 bg-surface p-6 shadow-sm">
      <div>
        <p className="label-caps">Operasyon</p>
        <h2 className="font-serif text-h2 text-primary">Rezervasyonlar</h2>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left font-sans text-sm">
          <thead className="border-b border-outline-variant/40 text-on-surface-variant">
            <tr>
              <th className="py-3">Referans</th>
              <th>Misafir</th>
              <th>İletişim</th>
              <th>Oda</th>
              <th>Tarih</th>
              <th>Durum</th>
              <th className="text-right">Toplam</th>
              <th className="text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.id} className="border-b border-outline-variant/20 align-top">
                <td className="py-4 font-medium">{reservation.reference}</td>
                <td>
                  {reservation.firstName} {reservation.lastName}
                  <div className="text-on-surface-variant">TC: {reservation.tcId}</div>
                </td>
                <td>
                  {reservation.phone}
                  <div className="text-on-surface-variant">{reservation.email}</div>
                </td>
                <td>
                  {reservation.roomName}
                  <div className="text-on-surface-variant">Oda No: {reservation.roomNo}</div>
                </td>
                <td>
                  {reservation.checkIn.toLocaleDateString("tr-TR")} - {reservation.checkOut.toLocaleDateString("tr-TR")}
                  <div className="text-on-surface-variant">{reservation.nights} gece</div>
                </td>
                <td>
                  <form action={updateReservationStatusAction.bind(null, reservation.id)}>
                    <select
                      name="status"
                      defaultValue={reservation.status}
                      className="rounded border border-outline-variant/50 bg-white px-3 py-2"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <button className="ml-2 underline underline-offset-4" type="submit">
                      Kaydet
                    </button>
                  </form>
                </td>
                <td className="text-right">{formatPrice(reservation.total)}</td>
                <td>
                  <form action={deleteReservationAction.bind(null, reservation.id)} className="flex justify-end">
                    <button className="button-secondary px-3 py-2 text-red-700" type="submit">
                      <Trash2 size={15} /> Sil
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!reservations.length && <p className="py-8 text-center font-sans text-sm text-on-surface-variant">Kayıt yok.</p>}
      </div>
    </section>
  );
}
