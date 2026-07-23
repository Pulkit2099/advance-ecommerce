import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { productId, rating, title, comment } = await req.json();
    const userId = (session.user as { id: string }).id;

    const existing = await db.review.findUnique({
      where: { userId_productId: { userId, productId } },
    });

    if (existing) {
      return NextResponse.json({ error: "Already reviewed" }, { status: 409 });
    }

    const review = await db.review.create({
      data: { userId, productId, rating, title, comment },
    });

    const avgResult = await db.review.aggregate({
      where: { productId, isApproved: true },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await db.product.update({
      where: { id: productId },
      data: {
        rating: avgResult._avg.rating || 0,
        numReviews: avgResult._count.rating,
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    console.error("Review error:", error);
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}
