import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/prisma";
import { OrdersList } from "@/components/orders/orders-list";

export const metadata: Metadata = {
  title: "My Orders",
};

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/login");

  const orders = await db.order.findMany({
    where: { userId: (session.user as { id: string }).id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <OrdersList orders={orders} />
    </div>
  );
}
