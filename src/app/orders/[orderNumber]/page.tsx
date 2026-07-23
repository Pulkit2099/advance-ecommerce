import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface OrderPageProps {
  params: Promise<{ orderNumber: string }>;
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  const { orderNumber } = await params;
  return { title: `Order #${orderNumber}` };
}

export default async function OrderPage({ params }: OrderPageProps) {
  const session = await auth();
  if (!session?.user) redirect("/auth/login");

  const { orderNumber } = await params;
  const order = await db.order.findUnique({
    where: { orderNumber },
    include: {
      items: { include: { product: { include: { images: { take: 1 } } } } },
      payment: true,
    },
  });

  if (!order || order.userId !== (session.user as { id: string }).id) notFound();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED": return "success" as const;
      case "CANCELLED": case "RETURNED": return "destructive" as const;
      default: return "secondary" as const;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Order #{order.orderNumber}</h1>
          <p className="text-muted-foreground mt-1">Placed on {format(new Date(order.createdAt), "MMMM d, yyyy")}</p>
        </div>
        <Badge variant={getStatusVariant(order.status)} className="text-sm px-3 py-1">{order.status}</Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader><CardTitle className="text-base">Shipping Address</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-1">
            <p className="font-medium">{order.shippingName}</p>
            <p>{order.shippingStreet}</p>
            <p>{order.shippingCity}, {order.shippingState} {order.shippingZip}</p>
            <p>{order.shippingCountry}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Payment Info</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-1">
            <p>Method: {order.paymentMethod || "N/A"}</p>
            <p>Status: <Badge variant={getStatusVariant(order.paymentStatus)}>{order.paymentStatus}</Badge></p>
            {order.trackingNumber && <p>Tracking: {order.trackingNumber}</p>}
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader><CardTitle className="text-base">Order Items</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                {item.product?.images[0] ? (
                  <img src={item.product.images[0].url} alt={item.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-xs">Img</div>
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity} × {formatPrice(item.price)}</p>
              </div>
              <p className="font-bold">{formatPrice(item.total)}</p>
            </div>
          ))}
          <Separator />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingCost === 0 ? "Free" : formatPrice(order.shippingCost)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>}
            <Separator />
            <div className="flex justify-between font-bold text-lg"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
        </CardContent>
      </Card>

      <Button asChild variant="outline">
        <Link href="/orders">← Back to Orders</Link>
      </Button>
    </div>
  );
}
