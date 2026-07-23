import { db } from "@/lib/prisma";
import { ProductCard } from "@/components/products/product-card";

interface RelatedProductsProps {
  categoryId: string;
  productId: string;
}

export async function RelatedProducts({ categoryId, productId }: RelatedProductsProps) {
  const products = await db.product.findMany({
    where: { categoryId, isActive: true, NOT: { id: productId } },
    include: { images: { take: 1, orderBy: { position: "asc" } }, brand: true },
    take: 4,
    orderBy: { soldCount: "desc" },
  });

  if (products.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
