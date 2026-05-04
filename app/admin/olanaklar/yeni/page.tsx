import { AmenityForm } from "@/components/AdminForms";

export default function NewAmenityPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Yeni Kayıt</p>
        <h2 className="font-serif text-h2 text-primary">Olanak Oluştur</h2>
      </div>
      <AmenityForm />
    </div>
  );
}
