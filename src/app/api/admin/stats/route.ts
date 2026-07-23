import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user || (session.user as { role: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [totalUsers, totalProducts, totalOrders, totalRevenue, recentOrders, lowStockProducts] =
    await Promise.all([
      db.user.count(),
      db.product.count(),
      db.order.count(),
      db.order.aggregate({ _sum: { total: true }, where: { paymentStatus: "SUCCEEDED" } }),
      db.order.findMany({ orderBy: { createdAt: "desc" }, take: 5, include: { user: { select: { name: true } } } }),
      db.product.findMany({
        where: { isActive: true },
        include: { inventory: true },
        take: 5,
      }),
    ]);

  const lowStock = lowStockProducts.filter(
    (p) => p.inventory && p.inventory.quantity <= p.inventory.lowStockThreshold,
  );

  return NextResponse.json({
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    recentOrders,
    lowStockProducts: lowStock,
  });
}
