import { db } from "@/lib/prisma";
import { AdminCategoriesContent } from "@/components/admin/admin-categories-content";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const rawCategories = await db.category.findMany({
    include: { _count: { select: { products: true } }, children: { include: { _count: { select: { products: true } } } } },
    where: { parentId: null },
    orderBy: { name: "asc" },
  });

  const categories = rawCategories.map((c) => ({
    ...c,
    children: c.children.map((ch) => ({
      ...ch,
      _count: ch._count,
    })),
  }));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Categories</h1>
      <AdminCategoriesContent categories={categories} />
    </div>
  );
}
