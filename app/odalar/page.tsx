import { Filter } from "lucide-react";
import { Footer } from "@/components/Footer";
import { RoomCard } from "@/components/RoomCard";
import { SiteHeader } from "@/components/SiteHeader";
import { getPublishedRooms } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Odalarımız"
};

type RoomsPageProps = {
  searchParams: Promise<{ view?: string; price?: string }>;
};

export default async function RoomsPage({ searchParams }: RoomsPageProps) {
  const params = await searchParams;
  const rooms = await getPublishedRooms();
  const filteredRooms = rooms.filter((room) => {
    const viewOk = !params.view || params.view === "all" || room.view.toLocaleLowerCase("tr-TR").includes(params.view);
    const priceOk =
      !params.price ||
      params.price === "all" ||
      (params.price === "low" && room.price < 2000) ||
      (params.price === "mid" && room.price >= 2000 && room.price <= 4000) ||
      (params.price === "high" && room.price > 4000);

    return viewOk && priceOk;
  });

  return (
    <div className="bg-background">
      <SiteHeader active="odalar" />
      <main className="container-frame pt-[120px]">
        <section className="mb-16">
          <h1 className="font-serif text-4xl font-semibold leading-tight text-primary md:text-display-lg">
            Süitler ve Odalar
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-body-lg text-on-surface-variant">
            Varto&apos;nun kalbinde doğal zarafeti keşfedin. Her alan, doğal güzelliği tavizsiz konforla harmanlamak
            için tasarlandı.
          </p>

          <form className="mt-12 grid gap-6 border-t border-outline-variant pt-8 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <label>
              <span className="label-caps mb-2 block">Oda Tipi</span>
              <select
                name="view"
                defaultValue={params.view ?? "all"}
                className="w-full rounded-none border-0 border-b border-outline-variant bg-surface-container px-4 py-3 font-sans text-body-md text-on-surface focus:border-primary focus:ring-0"
              >
                <option value="all">Tüm Odalar</option>
                <option value="dağ">Dağ Manzaralı</option>
                <option value="vadi">Vadi Manzaralı</option>
                <option value="avlu">Avlu Manzaralı</option>
              </select>
            </label>
            <label>
              <span className="label-caps mb-2 block">Fiyat Aralığı</span>
              <select
                name="price"
                defaultValue={params.price ?? "all"}
                className="w-full rounded-none border-0 border-b border-outline-variant bg-surface-container px-4 py-3 font-sans text-body-md text-on-surface focus:border-primary focus:ring-0"
              >
                <option value="all">Tüm Fiyatlar</option>
                <option value="low">₺2.000 Altı</option>
                <option value="mid">₺2.000 - ₺4.000 Arası</option>
                <option value="high">₺4.000 Üzeri</option>
              </select>
            </label>
            <button className="button-secondary h-[50px]" type="submit">
              <Filter size={16} /> Filtrele
            </button>
          </form>
        </section>

        <section className="grid gap-12 lg:grid-cols-2">
          {filteredRooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </section>
        {!filteredRooms.length && (
          <p className="rounded border border-outline-variant/30 bg-surface p-8 text-center font-sans text-on-surface-variant">
            Seçtiğiniz filtrelere uygun oda bulunamadı.
          </p>
        )}
      </main>
      <Footer />
    </div>
  );
}
