import type { createReservationAction } from "@/lib/actions";

type GuestFormProps = {
  id?: string;
  action?: typeof createReservationAction;
  roomSlug: string;
  checkIn?: string;
  checkOut?: string;
};

export function GuestForm({ id = "guest-form", action, roomSlug, checkIn = "2026-10-12", checkOut = "2026-10-15" }: GuestFormProps) {
  return (
    <form
      id={id}
      action={action}
      className="grid grid-cols-1 gap-6 border border-outline-variant/30 bg-surface-container-lowest p-6 md:grid-cols-2 md:p-8"
    >
      <input type="hidden" name="roomSlug" value={roomSlug} />
      <label className="space-y-4">
        <span className="label-caps">Ad</span>
        <input required className="field-minimal" name="firstName" placeholder="Adınız" type="text" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Soyad</span>
        <input required className="field-minimal" name="lastName" placeholder="Soyadınız" type="text" />
      </label>
      <label className="space-y-4 md:col-span-2">
        <span className="label-caps">TC Kimlik No (11 Haneli)</span>
        <input required minLength={11} maxLength={11} className="field-minimal" name="tcId" placeholder="11 Haneli TC Kimlik Numaranız" type="text" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Telefon</span>
        <input required className="field-minimal" name="phone" placeholder="+90 5XX XXX XX XX" type="tel" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">E-posta</span>
        <input required className="field-minimal" name="email" placeholder="ornek@email.com" type="email" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Giriş</span>
        <input required className="field-minimal" name="checkIn" defaultValue={checkIn} type="date" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Çıkış</span>
        <input required className="field-minimal" name="checkOut" defaultValue={checkOut} type="date" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Yetişkin</span>
        <input required min={1} className="field-minimal" name="adults" defaultValue={2} type="number" />
      </label>
      <label className="space-y-4">
        <span className="label-caps">Çocuk</span>
        <input required min={0} className="field-minimal" name="children" defaultValue={0} type="number" />
      </label>
    </form>
  );
}
