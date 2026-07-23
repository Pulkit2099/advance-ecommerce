import { Metadata } from "next";
import { db } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { format } from "date-fns";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user || (session.user as { role: string }).role !== "ADMIN") redirect("/");

  const [totalUsers, totalProducts, totalOrders, revenueResult, recentOrders] = await Promise.all([
    db.user.count(),
    db.product.count(),
    db.order.count(),
    db.order.aggregate({ _sum: { total: true }, where: { paymentStatus: "SUCCEEDED" } }),
    db.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { user: { select: { name: true } }, items: true },
    }),
  ]);

  const totalRevenue = revenueResult._sum.total || 0;

  const stats = [
    { title: "Total Revenue", value: formatPrice(totalRevenue), icon: DollarSign, change: "+12.5%" },
    { title: "Orders", value: totalOrders.toString(), icon: ShoppingCart, change: "+8.2%" },
    { title: "Products", value: totalProducts.toString(), icon: Package, change: "" },
    { title: "Customers", value: totalUsers.toString(), icon: Users, change: "" },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED": return "success" as const;
      case "CANCELLED": return "destructive" as const;
      case "SHIPPED": return "default" as const;
      default: return "secondary" as const;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              {stat.change && <p className="text-xs text-green-600">{stat.change} from last month</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                <div>
                  <p className="font-medium">#{order.orderNumber}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.user?.name || "Unknown"} • {format(new Date(order.createdAt), "MMM d, yyyy")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{formatPrice(order.total)}</p>
                  <Badge variant={getStatusVariant(order.status)} className="text-xs">{order.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
