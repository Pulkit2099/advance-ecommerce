import { notFound } from "next/navigation";
import { db } from "@/lib/prisma";
import { AdminProductForm } from "@/components/admin/admin-product-form";

type EditProductPageProps = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id },
    include: { images: true, inventory: true },
  });

  const [categories, brands] = await Promise.all([
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.brand.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <AdminProductForm product={product} categories={categories} brands={brands} />
    </div>
  );
}
