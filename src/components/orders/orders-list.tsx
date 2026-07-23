import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { format } from "date-fns";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  createdAt: Date;
  items: { name: string }[];
}

export function OrdersList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground mb-6">No orders yet</p>
        <Button asChild>
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED": return "success" as const;
      case "CANCELLED": case "RETURNED": return "destructive" as const;
      case "SHIPPED": return "default" as const;
      default: return "secondary" as const;
    }
  };

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link key={order.id} href={`/orders/${order.orderNumber}`}>
          <div className="border rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">#{order.orderNumber}</span>
                  <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {format(new Date(order.createdAt), "MMM d, yyyy")} • {order.items.length} item(s)
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{formatPrice(order.total)}</p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
