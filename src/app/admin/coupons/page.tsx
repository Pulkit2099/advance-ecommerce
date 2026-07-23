import { db } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminCouponsPage() {
  const coupons = await db.coupon.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Coupons</h1>
      {/* Desktop table */}
      <div className="border rounded-xl overflow-x-auto hidden md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 font-medium">Code</th>
              <th className="text-left p-3 font-medium">Discount</th>
              <th className="text-left p-3 font-medium">Used</th>
              <th className="text-left p-3 font-medium">Expires</th>
              <th className="text-left p-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id} className="border-t">
                <td className="p-3 font-mono font-bold">{coupon.code}</td>
                <td className="p-3">{coupon.isPercent ? `${coupon.discount}%` : formatPrice(coupon.discount)}</td>
                <td className="p-3">{coupon.usedCount}{coupon.usageLimit ? ` / ${coupon.usageLimit}` : ""}</td>
                <td className="p-3 text-muted-foreground">
                  {coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString() : "Never"}
                </td>
                <td className="p-3">
                  <span className={coupon.isActive ? "text-green-600" : "text-muted-foreground"}>
                    {coupon.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="border rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-lg">{coupon.code}</span>
              <span className={coupon.isActive ? "text-green-600 text-sm" : "text-muted-foreground text-sm"}>
                {coupon.isActive ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1 text-sm">
              <span className="text-muted-foreground">Discount:</span>
              <span>{coupon.isPercent ? `${coupon.discount}%` : formatPrice(coupon.discount)}</span>
              <span className="text-muted-foreground">Used:</span>
              <span>{coupon.usedCount}{coupon.usageLimit ? ` / ${coupon.usageLimit}` : ""}</span>
              <span className="text-muted-foreground">Expires:</span>
              <span>{coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString() : "Never"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
