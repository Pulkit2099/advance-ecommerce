import { db } from "@/lib/prisma";
import { AdminOrdersTable } from "@/components/admin/admin-orders-table";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await db.order.findMany({
    include: { user: { select: { name: true, email: true } }, items: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      <AdminOrdersTable orders={orders} />
    </div>
  );
}
