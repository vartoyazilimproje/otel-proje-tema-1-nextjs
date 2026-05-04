import { notFound } from "next/navigation";
import { RoomForm } from "@/components/AdminForms";
import { prisma } from "@/lib/prisma";

export default async function EditRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = await prisma.room.findUnique({ where: { id } });

  if (!room) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Düzenle</p>
        <h2 className="font-serif text-h2 text-primary">{room.name}</h2>
      </div>
      <RoomForm room={room} />
    </div>
  );
}
