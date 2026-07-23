"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Check, Trash2 } from "lucide-react";

interface Review {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  isApproved: boolean;
  createdAt: Date;
  user: { name: string | null; email: string | null } | null;
  product: { name: string } | null;
}

export function AdminReviewsTable({ reviews: initialReviews }: { reviews: Review[] }) {
  const [reviews, setReviews] = useState(initialReviews);

  const toggleApproval = async (id: string, isApproved: boolean) => {
    try {
      await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved }),
      });
      setReviews(reviews.map((r) => (r.id === id ? { ...r, isApproved } : r)));
      toast({ title: isApproved ? "Review approved" : "Review hidden" });
    } catch {
      toast({ title: "Failed", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    try {
      await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
      setReviews(reviews.filter((r) => r.id !== id));
      toast({ title: "Review deleted" });
    } catch {
      toast({ title: "Failed", variant: "destructive" });
    }
  };

  return (
    <>
      {/* Desktop table */}
      <div className="border rounded-xl overflow-x-auto hidden md:block">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 font-medium">Review</th>
              <th className="text-left p-3 font-medium">Product</th>
              <th className="text-left p-3 font-medium">Rating</th>
              <th className="text-left p-3 font-medium">Status</th>
              <th className="text-right p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id} className="border-t">
                <td className="p-3">
                  {review.title && <p className="font-medium">{review.title}</p>}
                  <p className="text-xs text-muted-foreground truncate max-w-[200px]">{review.comment}</p>
                  <p className="text-xs text-muted-foreground">by {review.user?.name || "Anonymous"}</p>
                </td>
                <td className="p-3">{review.product?.name || "-"}</td>
                <td className="p-3">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</td>
                <td className="p-3">
                  <Badge variant={review.isApproved ? "success" : "secondary"}>
                    {review.isApproved ? "Approved" : "Pending"}
                  </Badge>
                </td>
                <td className="p-3 text-right">
                  <div className="flex justify-end gap-1">
                    {!review.isApproved && (
                      <Button variant="ghost" size="icon" onClick={() => toggleApproval(review.id, true)}>
                        <Check className="h-4 w-4 text-green-600" />
                      </Button>
                    )}
                    {review.isApproved && (
                      <Button variant="ghost" size="icon" onClick={() => toggleApproval(review.id, false)}>
                        Hide
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(review.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {reviews.map((review) => (
          <div key={review.id} className="border rounded-xl p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {review.title && <p className="font-medium">{review.title}</p>}
                <p className="text-xs text-muted-foreground truncate">{review.comment}</p>
              </div>
              <div className="flex gap-1 shrink-0">
                {!review.isApproved ? (
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toggleApproval(review.id, true)}>
                    <Check className="h-4 w-4 text-green-600" />
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => toggleApproval(review.id, false)}>
                    Hide
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(review.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
              <span className="text-muted-foreground">{review.product?.name || "-"}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">by {review.user?.name || "Anonymous"}</span>
              <Badge variant={review.isApproved ? "success" : "secondary"}>
                {review.isApproved ? "Approved" : "Pending"}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
