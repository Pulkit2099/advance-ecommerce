import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      items,
      shippingName,
      shippingPhone,
      shippingStreet,
      shippingCity,
      shippingState,
      shippingZip,
      shippingCountry,
      paymentMethod,
      notes,
      subtotal,
      shippingCost,
      discount,
      total,
      couponCode,
    } = body;

    const userId = (session.user as { id: string }).id;

    const order = await db.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId,
        subtotal,
        shippingCost,
        discount,
        total,
        shippingName,
        shippingPhone,
        shippingStreet,
        shippingCity,
        shippingState,
        shippingZip,
        shippingCountry,
        paymentMethod,
        notes,
        items: {
          create: items.map((item: { productId: string; variantId?: string; quantity: number }) => ({
            productId: item.productId,
            variantId: item.variantId || null,
            name: "Product",
            price: 0,
            quantity: item.quantity,
            total: 0,
          })),
        },
      },
      include: { items: true },
    });

    if (couponCode) {
      await db.coupon.updateMany({
        where: { code: couponCode },
        data: { usedCount: { increment: 1 } },
      });
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await db.order.findMany({
    where: { userId: (session.user as { id: string }).id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}
