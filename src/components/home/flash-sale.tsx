import { db } from "@/lib/prisma";
import { ProductCard } from "@/components/products/product-card";

export async function FlashSale() {
  const products = await db.product.findMany({
    where: { salePrice: { not: null }, isActive: true },
    include: { images: { take: 1, orderBy: { position: "asc" } }, brand: true },
    take: 4,
    orderBy: { soldCount: "desc" },
  });

  if (products.length === 0) return null;

  return (
    <section className="bg-red-50 dark:bg-red-950/20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Flash Sale 🔥</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
