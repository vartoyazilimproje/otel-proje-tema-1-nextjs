export const images = {
  hero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBt_GFL4Qonc8_5TXl5ialX9CfUBmrPgkHwyuRT9cwZ6tnQx88sJ47TZo_XGy8zs8Rllz7jBHCtW3G3DZwD7pU_opoUrw3YXct0LGwpWLw5vS93oPVNtQURuOgwmFmQ02P_kLDZsXF962YgzbRq0CvAqTay2vbgWrLMALku3cQlRK6seeh-znlo1JH490tptm0B5CLdcWuGee_FCJpGG6a7QG3X_yHS7zeg8Bamc-y4EoANgCa0LyhwGiR14Xjrro1nerkaWp1ilSE",
  lobby:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBa6diZtYs3zo0sPAvpJsVDZ6mB1YKdd0UzLfjkWzcv-sx349SEAa9mvn-4u7pJi7cvM9lJeHPAYv-BaCE9lTuZTNhyzHkkaptRYnvfRcm5o12_cwKspda4hHB8MZij2j9b8wcJ5oFC315gC16WJfjG-OSmRQmNjxtPOVvQj-SotDTSkXSC-2azpsCAh027qCjlMGK9ouf9rnZv8VKJltsQpbJf79xPNrGoCSwF430nADSifbvyYZFT6fv0y7f3VuJkNYdpgE94cpo",
  about:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCYsoFr8EDxcZz8hhkzUOpQ-jgJTQzvyA2rQUQIcr2iwWFzmh-kVXb_J3DyAThULfnK_MEJ3RjqxxaKo7V5_u0MIXFKePfj2QHFx3qftWOWmHeXGYyb0KBPM2mOqPj81-c8MnV-Oqs5lmT6iN-f6h7c2SDCP7d1LsW0X4yK0zRGIfXYbkVAFt26aRDdTuwlNP-nqcYZFr96a8E2l0LjNlS_2Jkt7gDzx00fAB7dMRsJy6VwkoECjHPCuZnvoz8NUDcPQvTWeCYhR_o",
  map:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB97FtGTLkTcyZcKD6qFCz8O0n0F1TNITMPTwVsvc29Qk3bG_FYaY-A_EBAmidueK2255SfJWCDc5PWUJB2joXvQA_CFWKnwq1zCT6k50DQcLe32tfDDhLX-Nq6x6EFfRySiF4XVjSPwYzwBgdrBAmFYQm-ejE6vpEOyEWveaxqSj_FOC6ExquUQov0C4pjQQp9Qi6jELLHzWHGYMphEDNYlvHPKjvVxaQ_oH_ql8Ok4_oIeoSecs1Itsv_4fuhaiyP1S3LYt1RINY",
  bath:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC3Ma0g0AtT_8zgfkFzernX1G1KwmojGs3zmhpZQnVG_807MkAxL8rEpFsSuqHwCdd_oLwfwkMUsmviRFK5GueBU5aTBqmwYcjBxX2ZaWAdeUq7il-EufG-cIC4IhppBmFfhha9UJMvDgUD4rUoKBnkKf3ox4A3AwLQTOjPb4GIDK2HM3aYbfRVj_JT4fULaR7wLA8DIacV4gQguNxu2ftX_zujXq6SveQbwkalC1M8Al2H_cpfZtB0yjIf669JuRNa6myNZYt-r80",
  sitting:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBdoAmra5DmHY93U5Pr-MuWChXLjXafBn-9mIIE0CjwIc9LgGlDTDuKp1_JiL2wsSToLSoIVAvNPCXJ1za0-p441e5Ds03l51lePQMr8vKDPn-R07YgJHxmtbjk2pHAJ4zh4Es5iy4bY6Kn04_hLBV7dZdt13xWOxhT042lPtRswr-V34f70EQWVnOWP7Xh1O_dWaHevCIlHDCqehfCgfj_jNGmg8EPbzgfWL7-UYjt6lPYl6eYFRXkNMjmVvjV9BVx2qfxVmItvD4",
  summary:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAikkt8ssjeKYCqKnPs6eiqcVm4BeOdF4dDjemdtJ-SA6KFOsyj99yaZY8EZn8v3XjE5rnC_lGicWEAsjcJlLr_QIu8LlRkLsgSofQGeUvN_w3QCpzuUfPxAAynDTwe7ZfY5v4d4gTahCHM9z7XQLVDF2wTv2O0HpFX4ooUxeW-DyLM23tgi7n56H0t8NP-NbhE-fua4MofSA5Mauml03y-VkviT942seIpuyQOH2d3-rUQDdRfTAIc2ygcZvs8ZXpyMdKMfs02in4"
};

export const navItems = [
  { href: "/odalar", label: "Odalar", id: "odalar" },
  { href: "/#imkanlar", label: "İmkanlar", id: "imkanlar" },
  { href: "/hakkimizda", label: "Hakkımızda", id: "hakkimizda" },
  { href: "/hakkimizda#iletisim", label: "İletişim", id: "iletisim" }
];

export type PublicRoom = {
  id?: string;
  slug: string;
  name: string;
  detailName: string;
  short: string;
  description: string;
  price: number;
  size: string;
  bed: string;
  view: string;
  roomNo: string;
  guests: string;
  capacity: number;
  floorOptions: string[];
  image: string;
  galleryImage?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
};

export const defaultRooms: PublicRoom[] = [
  {
    slug: "premium-dag-manzarali-suit",
    name: "Zirve Süit",
    detailName: "Premium Dağ Manzaralı Suit",
    short: "Varto dağlarının panoramik manzarası, özel teras ve her detayda tavizsiz lüks sunan en özel odamız.",
    description:
      "Dağ siluetinin sakinliğini içeri taşıyan geniş pencereler, doğal taş dokular ve rafine mobilyalarla tasarlanan bu suit; dinlenmek, çalışmak ve uzun konaklamalar için ferah bir alan sunar.",
    price: 4500,
    size: "65 m²",
    bed: "1 Çift Kişilik",
    view: "Dağ",
    roomNo: "304",
    guests: "2 Yetişkin",
    capacity: 2,
    floorOptions: ["101", "102", "105"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD87y7Jz9dYySCz87GeVz6ZlYVW3PFPH6mrYJxoC130gDl3l5td7SDBlJD3UJGo8CPrhYWVMaSbilhlYRGWOHTQVT32yCcrRFQ1b6YUZ_wyrXmGRRCsFlBl4H-5eU0_uoImKhzSen6VXhURmrRMJD_MpX4ST0TzmOAx3_qUDeY98gwD0sxeYYTGDoTWaCX8hdX-xvFR2WXHO7DxSgD-Ul--eAE7s9Ov7dB4rVgCtp3sJ_eC-HwtAcpNy1lImZiZvuUoPnwA4LjwUU0",
    galleryImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfoZiefLdJL6hRFPArSrnPaptqWASrhhb0Bbjj97_O2JDzrSM9lf-GjVrILDLEWO4oGlCh3cCURC_l-PpLxsY1UGCLO6ZryM2QgW5Sjb5iDUuEw-MJWGDAACAmlCVFjPjET0jGno8RIhcl5b4OtE5R9azkgBoWZMnJfiyXUp04alxtds7Jo1v_1W6eMCIrBliYrCBF3scaLTEsadpf21xp3DuR-mOT-mSqeULa35hCM_i1d0DMfhMDazkVmR5Bx6x2jmFYLU9FPMY",
    isFeatured: true,
    isPublished: true,
    sortOrder: 1
  },
  {
    slug: "vadi-manzarali-oda",
    name: "Vadi Manzaralı Oda",
    detailName: "Vadi Manzaralı Oda",
    short: "Yemyeşil vadi manzarası sunan, alan ve ışığı vurgulayan minimalist dekoruyla huzurlu bir sığınak.",
    description:
      "Sade çizgiler, sıcak ahşap yüzeyler ve gün ışığını içeri alan planıyla dinlenme odaklı bir konaklama deneyimi.",
    price: 2800,
    size: "42 m²",
    bed: "1 Çift Kişilik",
    view: "Vadi",
    roomNo: "208",
    guests: "2 Yetişkin",
    capacity: 2,
    floorOptions: ["203", "208", "212"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiqC9NmKSl0ddjcEsxkrQy5_T-qxHEKqdG6DDyGX9htEVC3W0yIUPbeB8fTO6VKEAmH4bauZ2rXNzCPqtW-tYWoUZpQLSwOJyO2FJpXyWMWDbfWvm1Z6-1vR4-12-YpQxjOENKt9eGaj2xA9aqCAy09SuFMgF61qGGoc8tcH8JczYuY4vU13eOvMuQHONo8bSnoiIaIjRAxfNUYXm6NaYMHdMVD28ZmABO6VMBUXVEpKfuno3rWeq-ITPR8q2ukwxEF9Fy7wbAIEY",
    isFeatured: true,
    isPublished: true,
    sortOrder: 2
  },
  {
    slug: "standart-oda",
    name: "Standart Oda",
    detailName: "Standart Oda",
    short: "Samimi ve zarif. Özenle tasarlanmış bir alanda tüm temel konforları sunan güçlü bir başlangıç noktası.",
    description: "Net plan, dingin renkler ve konforlu yatak düzeniyle kısa seyahatler için sade ve güvenilir bir seçenek.",
    price: 1800,
    size: "30 m²",
    bed: "1 Çift Kişilik",
    view: "Avlu",
    roomNo: "114",
    guests: "2 Yetişkin",
    capacity: 2,
    floorOptions: ["111", "114", "118"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCb6MEEGcWLfjWtdtdkf-rsIIK40PvM3BhyAtmlke-jIGPe6Pee_WH9vYxF7VZ1-qYGSHTulAU_Iffw-XnLBnpCtCORV6HMpj6Mx9DE4VdEY8Zo_hijZq1BzijpL9nGjuGFhhCSmOlMYynJiNRvhXWuO8EioLhp5BjVYG_MR-kg1NA_fBr8_0XtApRSsS-oYHFjeunqQ7qA2Tluv5cvIUOW_6Q97rxxTfhIXCRUxM4DfHGk4zbr4jGPDIntiDuGt5gUecp_zmz3VUY",
    isFeatured: true,
    isPublished: true,
    sortOrder: 3
  },
  {
    slug: "iki-yatakli-yonetici-odasi",
    name: "İki Yataklı Yönetici Odası",
    detailName: "İki Yataklı Yönetici Odası",
    short: "Seyahat arkadaşları veya meslektaşlar için ideal; geniş alan, iki yatak ve çalışma düzeni sunar.",
    description:
      "İş seyahati ve ortak konaklamalar için tasarlanan oda, sessiz bir çalışma alanı ve dengeli depolama çözümleriyle tamamlanır.",
    price: 3200,
    size: "50 m²",
    bed: "2 Tek Kişilik",
    view: "Dağ",
    roomNo: "212",
    guests: "2 Yetişkin",
    capacity: 2,
    floorOptions: ["210", "212", "216"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcWz9IsAqIv2bUXeEYICIVBBlnJA_fNCSkR1QWBx5jOwHsHoDvuUPqhIQwH-IiwSoMRYEYCklSfj39yYk2-2__6KgEbdsS3Ekjm55eoUG5Sls-wBeV_4BGazZNM3yh3VWSbwP1uig62ItfIVjITSFq657QNFPTYzyRjyToOvy1ToA1kQPLELfTkwXJAAVNPvzae-eRAgRomcunQdN8OHuNeW9vDflAfB9n6c7Rdvy7ID35lvsSrmT4YZ9PKP8qWPzL_aZ2QHxz0Uo",
    isFeatured: false,
    isPublished: true,
    sortOrder: 4
  }
];

export const defaultAmenities = [
  { title: "Ücretsiz Wi-Fi", text: "Tüm alanlarda kesintisiz yüksek hızlı internet.", icon: "wifi", sortOrder: 1, isPublished: true },
  { title: "Otopark", text: "Misafirlerimize özel güvenli otopark alanı.", icon: "parking", sortOrder: 2, isPublished: true },
  { title: "Kahvaltı", text: "Yöresel lezzetlerle zenginleştirilmiş sabah kahvaltısı.", icon: "utensils", sortOrder: 3, isPublished: true },
  { title: "7/24 Resepsiyon", text: "İhtiyaçlarınız için her an hizmetinizdeyiz.", icon: "concierge", sortOrder: 4, isPublished: true }
];

export const roomAmenities = [
  { label: "Yüksek Hızlı Wi-Fi", icon: "wifi" },
  { label: "Merkezi İklimlendirme", icon: "snowflake" },
  { label: "Espresso Makinesi", icon: "coffee" },
  { label: "55\" Smart TV", icon: "tv" },
  { label: "Elektronik Kasa", icon: "shield" },
  { label: "24 Saat Oda Servisi", icon: "concierge" },
  { label: "Geniş Gardırop", icon: "briefcase" },
  { label: "Ütü Olanakları", icon: "heater" },
  { label: "Yağmur Duş", icon: "shower" }
];

export const defaultSiteSettings = {
  id: "main",
  hotelName: "Koğ Suit Otel",
  heroEyebrow: "Varto, Muş",
  heroTitle: "Konforun Yeni Adresi",
  heroSubtitle: "Doğanın sakinliğiyle modern mimarinin buluştuğu rafine bir konaklama deneyimi.",
  heroImage: images.hero,
  aboutTitle: "Varto'nun Doğasıyla Bütünleşen Bir Sığınak",
  aboutText:
    "Koğ Suit Otel, dağların doğal güzelliğini butik bir konforla harmanlıyor. Minimalist tasarım anlayışımız, dikkatinizi iç mekanın dinginliğine ve dış dünyanın ihtişamına yönlendirmek için kurgulandı.",
  aboutImage: images.lobby,
  address: "Varto, Muş, Türkiye",
  phone: "+90 555 123 45 67",
  email: "info@kogsuitotel.com",
  whatsapp: "905551234567",
  mapImage: images.map,
  ibanBank: "Ziraat Bankası",
  ibanReceiver: "Koğ Suit Otel Konaklama Tic. Ltd. Şti.",
  iban: "TR12 3456 7890 1234 5678 9012 34",
  taxRatePercent: 8
};

export function formatPrice(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0
  }).format(value);
}

export function createReservationReference() {
  return `KOG-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}
