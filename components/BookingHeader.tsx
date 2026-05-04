import Link from "next/link";

type BookingHeaderProps = {
  title: string;
};

export function BookingHeader({ title }: BookingHeaderProps) {
  return (
    <header className="border-b border-outline-variant/30 bg-white">
      <div className="mx-auto grid h-[66px] max-w-[1440px] grid-cols-3 items-center px-6 md:px-12">
        <Link href="/" className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-primary md:text-xl">
          Koğ Suit Otel
        </Link>
        <p className="text-center font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary md:text-sm">
          {title}
        </p>
        <Link
          href="/"
          className="justify-self-end font-sans text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-primary md:text-sm"
        >
          Siteye Dön
        </Link>
      </div>
    </header>
  );
}
