import { RoomForm } from "@/components/AdminForms";

export default function NewRoomPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Yeni Kayıt</p>
        <h2 className="font-serif text-h2 text-primary">Oda Oluştur</h2>
      </div>
      <RoomForm />
    </div>
  );
}
