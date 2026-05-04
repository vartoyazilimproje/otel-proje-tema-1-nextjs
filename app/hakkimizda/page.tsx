import Link from "next/link";
import { ChevronDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ImageFrame } from "@/components/ImageFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hakkımızda ve İletişim"
};

const faqs = [
  {
    question: "Otele evcil hayvan kabul ediliyor mu?",
    answer: "Belirli oda tiplerinde ve ön bilgilendirme ile evcil hayvan kabulü sağlanabilir."
  },
  {
    question: "Giriş ve çıkış saatleri nelerdir?",
    answer: "Giriş saati 14:00, çıkış saati 11:00 olarak planlanır."
  },
  {
    question: "Havalimanı transfer hizmetiniz var mı?",
    answer: "Talep üzerine Muş Havalimanı için transfer organizasyonu yapılabilir."
  }
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const contacts = [
    { title: "Adres", text: settings.address, icon: MapPin },
    { title: "Telefon", text: settings.phone, icon: Phone },
    { title: "E-posta", text: settings.email, icon: Mail }
  ];

  return (
    <div className="bg-background">
      <SiteHeader active="hakkimizda" />
      <main className="pt-20">
        <section className="container-frame grid gap-14 py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-20">
          <div>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-on-surface md:text-display-lg">
              Hikayemiz & Vizyonumuz
            </h1>
            <p className="mt-8 font-sans text-body-lg text-on-surface">
              Varto&apos;nun eşsiz doğasının kalbinde, modern konforu ve yöresel zarafeti bir araya getiren Koğ Suit
              Otel, misafirlerine sadece bir konaklama değil, unutulmaz bir deneyim sunmak için tasarlandı.
            </p>
            <p className="mt-7 font-sans text-body-md text-on-surface-variant">{settings.aboutText}</p>
          </div>
          <ImageFrame
            src={settings.aboutImage}
            alt="Koğ Suit Otel mimari dış cephe"
            className="h-[420px] border border-outline-variant/20 md:h-[470px]"
            priority
          />
        </section>

        <section id="iletisim" className="container-frame grid gap-6 py-10 md:grid-cols-[370px_1fr]">
          <div className="grid gap-3">
            {contacts.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="border border-outline-variant/25 bg-surface-container-low p-10 text-center">
                  <Icon className="mx-auto text-primary" size={30} />
                  <h2 className="mt-6 font-serif text-h3 text-on-surface">{card.title}</h2>
                  <p className="mt-4 whitespace-pre-line font-sans text-body-md text-on-surface-variant">{card.text}</p>
                </article>
              );
            })}
          </div>
          <div>
            <div className="relative h-[520px] overflow-hidden border border-outline-variant/25">
              <ImageFrame src={settings.mapImage} alt="Varto konum haritası" className="absolute inset-0 h-full w-full" />
              <div className="absolute bottom-8 left-8 font-serif text-h3 text-on-surface">Varto Konumumuz</div>
            </div>
            <Link
              href={`https://wa.me/${settings.whatsapp}`}
              className="flex items-center justify-center gap-3 bg-[#25D366] px-6 py-5 font-serif text-h3 text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle size={28} />
              WhatsApp ile Bize Ulaşın
            </Link>
          </div>
        </section>

        <section className="container-frame max-w-3xl py-section-gap">
          <h2 className="text-center font-serif text-h2 text-on-surface">Sıkça Sorulan Sorular</h2>
          <p className="mt-3 text-center font-sans text-body-sm text-on-surface-variant">
            Konaklamanız hakkında merak ettikleriniz.
          </p>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-outline-variant/25 bg-surface-container-low p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-body-md text-on-surface">
                  {faq.question}
                  <ChevronDown className="transition-transform group-open:rotate-180" size={18} />
                </summary>
                <p className="mt-4 font-sans text-body-sm text-on-surface-variant">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
