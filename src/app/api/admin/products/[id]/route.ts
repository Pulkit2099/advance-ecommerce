import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, ctx: RouteContext) {
  const session = await auth();
  if (!session?.user || (session.user as { role: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;
  const product = await db.product.findUnique({
    where: { id },
    include: { images: true, variants: true, inventory: true, category: true, brand: true },
  });

  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PATCH(req: NextRequest, ctx: RouteContext) {
  const session = await auth();
  if (!session?.user || (session.user as { role: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await ctx.params;
    const body = await req.json();
    const { name, slug, description, price, salePrice, sku, categoryId, brandId, isActive, isFeatured, isNew, inventory } = body;

    const product = await db.product.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        price: price ? Math.round(price * 100) : undefined,
        salePrice: salePrice !== undefined ? (salePrice ? Math.round(salePrice * 100) : null) : undefined,
        sku,
        categoryId,
        brandId,
        isActive,
        isFeatured,
        isNew,
        ...(inventory !== undefined && {
          inventory: { upsert: { create: { quantity: inventory, trackInventory: true }, update: { quantity: inventory } } },
        }),
      },
      include: { images: true, inventory: true },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Product update error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, ctx: RouteContext) {
  const session = await auth();
  if (!session?.user || (session.user as { role: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await ctx.params;
    await db.product.delete({ where: { id } });
    return NextResponse.json({ message: "Product deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
