import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminBannersPage() {
  const banners = await db.banner.findMany({ orderBy: { position: "asc" } });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Banners</h1>
      <div className="space-y-4">
        {banners.map((banner) => (
          <div key={banner.id} className="border rounded-xl p-4 flex items-center gap-4">
            <div className="w-32 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
              <img src={banner.image} alt={banner.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{banner.title}</p>
              {banner.subtitle && <p className="text-sm text-muted-foreground">{banner.subtitle}</p>}
            </div>
            <div className="text-right text-sm">
              <p className={banner.isActive ? "text-green-600" : "text-muted-foreground"}>
                {banner.isActive ? "Active" : "Inactive"}
              </p>
              <p className="text-muted-foreground">Position: {banner.position}</p>
            </div>
          </div>
        ))}
        {banners.length === 0 && <p className="text-muted-foreground">No banners configured</p>}
      </div>
    </div>
  );
}
