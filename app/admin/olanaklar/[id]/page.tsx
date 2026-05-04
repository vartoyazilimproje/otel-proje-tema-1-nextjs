import { notFound } from "next/navigation";
import { AmenityForm } from "@/components/AdminForms";
import { prisma } from "@/lib/prisma";

export default async function EditAmenityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const amenity = await prisma.amenity.findUnique({ where: { id } });

  if (!amenity) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Düzenle</p>
        <h2 className="font-serif text-h2 text-primary">{amenity.title}</h2>
      </div>
      <AmenityForm amenity={amenity} />
    </div>
  );
}
