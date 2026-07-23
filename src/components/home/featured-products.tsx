import { db } from "@/lib/prisma";
import { ProductCard } from "@/components/products/product-card";

export async function FeaturedProducts() {
  const products = await db.product.findMany({
    where: { isFeatured: true, isActive: true },
    include: { images: { take: 1, orderBy: { position: "asc" } }, brand: true },
    take: 8,
    orderBy: { createdAt: "desc" },
  });

  if (products.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
