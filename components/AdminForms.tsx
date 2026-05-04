import type { Amenity, Room, SiteSetting } from "@prisma/client";
import { createAmenityAction, createRoomAction, updateAmenityAction, updateRoomAction, updateSettingsAction } from "@/lib/actions";
import { defaultSiteSettings, images, type PublicRoom } from "@/lib/hotel-data";

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required = true
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="label-caps block">{label}</span>
      <input
        required={required}
        type={type}
        name={name}
        defaultValue={defaultValue ?? ""}
        className="w-full rounded border border-outline-variant/50 bg-white px-4 py-3 font-sans text-sm text-on-surface outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
  rows = 4
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
}) {
  return (
    <label className="space-y-2 md:col-span-2">
      <span className="label-caps block">{label}</span>
      <textarea
        required
        name={name}
        rows={rows}
        defaultValue={defaultValue ?? ""}
        className="w-full rounded border border-outline-variant/50 bg-white px-4 py-3 font-sans text-sm text-on-surface outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}

function Check({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-3 rounded border border-outline-variant/40 bg-white px-4 py-3 font-sans text-sm">
      <input name={name} type="checkbox" defaultChecked={defaultChecked} className="rounded border-outline-variant text-primary focus:ring-primary" />
      {label}
    </label>
  );
}

export function RoomForm({ room }: { room?: Room | PublicRoom }) {
  const action = room?.id ? updateRoomAction.bind(null, room.id) : createRoomAction;

  return (
    <form action={action} className="grid gap-5 rounded border border-outline-variant/40 bg-surface p-6 shadow-sm md:grid-cols-2">
      <Field label="Slug" name="slug" defaultValue={room?.slug} />
      <Field label="Liste Başlığı" name="name" defaultValue={room?.name} />
      <Field label="Detay Başlığı" name="detailName" defaultValue={room?.detailName} />
      <Field label="Gecelik Fiyat" name="price" type="number" defaultValue={room?.price ?? 2500} />
      <Field label="Metrekare" name="size" defaultValue={room?.size ?? "40 m²"} />
      <Field label="Yatak" name="bed" defaultValue={room?.bed ?? "1 Çift Kişilik"} />
      <Field label="Manzara" name="view" defaultValue={room?.view ?? "Dağ"} />
      <Field label="Varsayılan Oda No" name="roomNo" defaultValue={room?.roomNo ?? "101"} />
      <Field label="Misafir Etiketi" name="guests" defaultValue={room?.guests ?? "2 Yetişkin"} />
      <Field label="Kapasite" name="capacity" type="number" defaultValue={room?.capacity ?? 2} />
      <Field label="Sıralama" name="sortOrder" type="number" defaultValue={room?.sortOrder ?? 0} />
      <Field label="Boş Oda Numaraları" name="floorOptions" defaultValue={room?.floorOptions?.join(", ") ?? "101, 102, 105"} />
      <TextArea label="Kısa Açıklama" name="short" defaultValue={room?.short} rows={3} />
      <TextArea label="Detay Açıklama" name="description" defaultValue={room?.description} rows={6} />
      <TextArea label="Ana Görsel URL" name="image" defaultValue={room?.image ?? images.summary} rows={3} />
      <TextArea label="Galeri Görsel URL" name="galleryImage" defaultValue={room?.galleryImage} rows={3} />
      <Check label="Öne çıkan oda" name="isFeatured" defaultChecked={room?.isFeatured ?? true} />
      <Check label="Yayında" name="isPublished" defaultChecked={room?.isPublished ?? true} />
      <div className="md:col-span-2">
        <button className="button-primary px-8" type="submit">
          {room ? "Odayı Güncelle" : "Odayı Oluştur"}
        </button>
      </div>
    </form>
  );
}

export function AmenityForm({ amenity }: { amenity?: Amenity }) {
  const action = amenity ? updateAmenityAction.bind(null, amenity.id) : createAmenityAction;

  return (
    <form action={action} className="grid gap-5 rounded border border-outline-variant/40 bg-surface p-6 shadow-sm md:grid-cols-2">
      <Field label="Başlık" name="title" defaultValue={amenity?.title} />
      <Field label="İkon" name="icon" defaultValue={amenity?.icon ?? "wifi"} />
      <Field label="Sıralama" name="sortOrder" type="number" defaultValue={amenity?.sortOrder ?? 0} />
      <Check label="Yayında" name="isPublished" defaultChecked={amenity?.isPublished ?? true} />
      <TextArea label="Açıklama" name="text" defaultValue={amenity?.text} rows={3} />
      <div className="md:col-span-2">
        <button className="button-primary px-8" type="submit">
          {amenity ? "Olanağı Güncelle" : "Olanağı Oluştur"}
        </button>
      </div>
    </form>
  );
}

export function SettingsForm({ settings }: { settings?: SiteSetting }) {
  const data = settings ?? {
    ...defaultSiteSettings,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  return (
    <form action={updateSettingsAction} className="grid gap-5 rounded border border-outline-variant/40 bg-surface p-6 shadow-sm md:grid-cols-2">
      <Field label="Otel Adı" name="hotelName" defaultValue={data.hotelName} />
      <Field label="Hero Etiket" name="heroEyebrow" defaultValue={data.heroEyebrow} />
      <Field label="Hero Başlık" name="heroTitle" defaultValue={data.heroTitle} />
      <Field label="Telefon" name="phone" defaultValue={data.phone} />
      <Field label="E-posta" name="email" type="email" defaultValue={data.email} />
      <Field label="WhatsApp Numara" name="whatsapp" defaultValue={data.whatsapp} />
      <Field label="IBAN Banka" name="ibanBank" defaultValue={data.ibanBank} />
      <Field label="Vergi Oranı (%)" name="taxRatePercent" type="number" defaultValue={data.taxRatePercent} />
      <TextArea label="Hero Alt Metin" name="heroSubtitle" defaultValue={data.heroSubtitle} rows={3} />
      <TextArea label="Hero Görsel URL" name="heroImage" defaultValue={data.heroImage} rows={3} />
      <TextArea label="Hakkımızda Başlık" name="aboutTitle" defaultValue={data.aboutTitle} rows={2} />
      <TextArea label="Hakkımızda Metin" name="aboutText" defaultValue={data.aboutText} rows={5} />
      <TextArea label="Hakkımızda Görsel URL" name="aboutImage" defaultValue={data.aboutImage} rows={3} />
      <TextArea label="Adres" name="address" defaultValue={data.address} rows={2} />
      <TextArea label="Harita Görsel URL" name="mapImage" defaultValue={data.mapImage} rows={3} />
      <Field label="IBAN Alıcı" name="ibanReceiver" defaultValue={data.ibanReceiver} />
      <Field label="IBAN" name="iban" defaultValue={data.iban} />
      <div className="md:col-span-2">
        <button className="button-primary px-8" type="submit">
          Site Ayarlarını Kaydet
        </button>
      </div>
    </form>
  );
}
