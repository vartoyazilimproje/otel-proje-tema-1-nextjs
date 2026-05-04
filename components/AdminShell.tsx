import Link from "next/link";
import { BedDouble, Gauge, Hotel, ListChecks, Settings } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Genel Bakış", icon: Gauge },
  { href: "/admin/odalar", label: "Odalar", icon: BedDouble },
  { href: "/admin/rezervasyonlar", label: "Rezervasyonlar", icon: ListChecks },
  { href: "/admin/olanaklar", label: "Olanaklar", icon: Hotel },
  { href: "/admin/ayarlar", label: "Site Ayarları", icon: Settings }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-container-low">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-outline-variant/40 bg-primary text-on-primary lg:block">
        <div className="p-8">
          <Link href="/" className="font-serif text-2xl font-semibold">
            Koğ Suit Otel
          </Link>
          <p className="mt-2 font-sans text-sm text-white/55">Yönetim paneli</p>
        </div>
        <nav className="px-4">
          {adminLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded px-4 py-3 font-sans text-sm text-white/72 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-outline-variant/40 bg-surface/95 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="label-caps">Admin</p>
              <h1 className="font-serif text-h2 text-primary">Koğ Suit Yönetimi</h1>
            </div>
            <div className="flex gap-3">
              <Link href="/" className="button-secondary px-4 py-2">
                Siteyi Gör
              </Link>
              <Link href="/admin/odalar/yeni" className="button-primary px-4 py-2">
                Yeni Oda
              </Link>
            </div>
          </div>
        </header>
        <main className="px-5 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
