import { db } from "@/lib/prisma";
import { AdminReviewsTable } from "@/components/admin/admin-reviews-table";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const reviews = await db.review.findMany({
    include: {
      user: { select: { name: true, email: true } },
      product: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Reviews</h1>
      <AdminReviewsTable reviews={reviews} />
    </div>
  );
}
