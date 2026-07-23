import Link from "next/link";
import { db } from "@/lib/prisma";

export async function CategoryGrid() {
  const categories = await db.category.findMany({
    where: { parentId: null },
    take: 6,
    orderBy: { name: "asc" },
  });

  if (categories.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="group relative aspect-square overflow-hidden rounded-xl bg-muted hover:shadow-lg transition-all"
          >
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-sm font-medium">{category.name}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-end p-4">
              <span className="text-white font-semibold">{category.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
