import { Metadata } from "next";
import { db } from "@/lib/prisma";
import { AdminProductsTable } from "@/components/admin/admin-products-table";

export const metadata: Metadata = { title: "Products - Admin" };

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await db.product.findMany({
    include: { category: true, brand: true, inventory: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
      </div>
      <AdminProductsTable products={products} />
    </div>
  );
}
