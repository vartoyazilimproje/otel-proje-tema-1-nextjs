import Link from "next/link";
import { CalendarCheck, CircleDollarSign, DoorOpen, Hourglass } from "lucide-react";
import { getAdminOverview } from "@/lib/data";
import { formatPrice } from "@/lib/hotel-data";

export default async function AdminDashboardPage() {
  const overview = await getAdminOverview();

  const stats = [
    { label: "Toplam Oda", value: overview.roomCount, detail: `${overview.publishedRoomCount} oda yayında`, icon: DoorOpen },
    { label: "Rezervasyon", value: overview.reservationCount, detail: "Toplam kayıt", icon: CalendarCheck },
    { label: "Bekleyen", value: overview.pendingReservationCount, detail: "Onay bekliyor", icon: Hourglass },
    { label: "Gelir", value: formatPrice(overview.revenueTotal), detail: "Kayıtlı toplam", icon: CircleDollarSign }
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article key={stat.label} className="rounded border border-outline-variant/40 bg-surface p-5 shadow-sm">
              <Icon className="text-secondary" size={24} />
              <p className="mt-5 label-caps">{stat.label}</p>
              <p className="mt-2 font-serif text-3xl text-primary">{stat.value}</p>
              <p className="mt-1 font-sans text-sm text-on-surface-variant">{stat.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="rounded border border-outline-variant/40 bg-surface p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="label-caps">Son Hareketler</p>
            <h2 className="mt-2 font-serif text-h2 text-primary">Son Rezervasyonlar</h2>
          </div>
          <Link href="/admin/rezervasyonlar" className="button-secondary px-4 py-2">
            Tümünü Gör
          </Link>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left font-sans text-sm">
            <thead className="border-b border-outline-variant/40 text-on-surface-variant">
              <tr>
                <th className="py-3">Referans</th>
                <th>Misafir</th>
                <th>Oda</th>
                <th>Durum</th>
                <th className="text-right">Toplam</th>
              </tr>
            </thead>
            <tbody>
              {overview.latestReservations.map((reservation) => (
                <tr key={reservation.id} className="border-b border-outline-variant/20">
                  <td className="py-4 font-medium">{reservation.reference}</td>
                  <td>{reservation.firstName} {reservation.lastName}</td>
                  <td>{reservation.roomName}</td>
                  <td>{reservation.status}</td>
                  <td className="text-right">{formatPrice(reservation.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!overview.latestReservations.length && (
            <p className="py-8 text-center font-sans text-sm text-on-surface-variant">Henüz rezervasyon kaydı yok.</p>
          )}
        </div>
      </section>
    </div>
  );
}
