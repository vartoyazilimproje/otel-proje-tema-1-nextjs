import { SettingsForm } from "@/components/AdminForms";
import { prisma } from "@/lib/prisma";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: "main" } });

  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Site İçeriği</p>
        <h2 className="font-serif text-h2 text-primary">Genel Ayarlar</h2>
      </div>
      <SettingsForm settings={settings ?? undefined} />
    </div>
  );
}
