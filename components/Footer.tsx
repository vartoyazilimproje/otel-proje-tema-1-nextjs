import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/data";

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="mt-32 border-t border-outline-variant/40 bg-zinc-50">
      <div className="container-frame grid gap-12 py-16 md:grid-cols-3 md:py-20">
        <div>
          <Link href="/" className="font-serif text-xl font-semibold text-primary">
            {settings.hotelName}
          </Link>
          <p className="mt-6 max-w-xs font-sans text-body-sm text-on-surface-variant">
            © 2026 {settings.hotelName}. Varto, Muş. Doğayla iç içe rafine konaklama.
          </p>
          <Link
            href={`https://wa.me/${settings.whatsapp}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 font-sans text-sm text-green-700 transition-colors hover:bg-green-500/20"
          >
            <MessageCircle size={16} />
            WhatsApp Destek
          </Link>
        </div>
        <nav className="flex flex-col gap-4 font-sans text-sm text-on-surface-variant md:items-start">
          <Link className="text-primary underline underline-offset-4" href="/odalar">
            Odalar
          </Link>
          <Link className="hover:text-primary hover:underline hover:underline-offset-4" href="/hakkimizda">
            Hakkımızda
          </Link>
          <Link className="hover:text-primary hover:underline hover:underline-offset-4" href="/hakkimizda#iletisim">
            Konum
          </Link>
        </nav>
        <nav className="flex flex-col gap-4 font-sans text-sm text-on-surface-variant md:items-start">
          <Link className="hover:text-primary hover:underline hover:underline-offset-4" href="#">
            Gizlilik Politikası
          </Link>
          <Link className="hover:text-primary hover:underline hover:underline-offset-4" href={`https://wa.me/${settings.whatsapp}`}>
            WhatsApp Destek
          </Link>
          <Link className="hover:text-primary hover:underline hover:underline-offset-4" href="/admin">
            Admin Panel
          </Link>
        </nav>
      </div>
    </footer>
  );
}
