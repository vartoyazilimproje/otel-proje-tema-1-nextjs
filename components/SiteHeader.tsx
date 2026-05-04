import Link from "next/link";
import { Menu } from "lucide-react";
import { navItems } from "@/lib/hotel-data";

type SiteHeaderProps = {
  active?: "odalar" | "imkanlar" | "hakkimizda" | "iletisim";
};

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-outline-variant/30 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="font-serif text-xl font-bold tracking-tight text-primary md:text-2xl">
          Koğ Suit Otel
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 pb-1 font-serif text-sm tracking-tight transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/on-rezervasyon" className="button-primary hidden px-5 py-2 text-xs md:inline-flex">
            Rezervasyon Yap
          </Link>
          <button aria-label="Menü" className="inline-flex rounded border border-outline-variant p-2 md:hidden">
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
