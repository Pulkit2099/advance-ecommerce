"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/utils";

interface Review {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  createdAt: Date;
  user: { name: string | null; image: string | null } | null;
}

interface ProductReviewsProps {
  productId: string;
  reviews: Review[];
  rating: number;
  numReviews: number;
}

export function ProductReviews({ productId, reviews, rating, numReviews }: ProductReviewsProps) {
  const { data: session } = useSession();
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmitReview = async () => {
    if (comment.length < 10) {
      toast({ title: "Review must be at least 10 characters", variant: "destructive" });
      return;
    }
    try {
      await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, rating: newRating, title, comment }),
      });
      toast({ title: "Review submitted", description: "Your review will appear after moderation." });
      setShowForm(false);
      setTitle("");
      setComment("");
    } catch {
      toast({ title: "Failed to submit review", variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Customer Reviews</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl font-bold">{rating.toFixed(1)}</span>
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"}>★</span>
              ))}
            </div>
            <span className="text-muted-foreground">({numReviews} reviews)</span>
          </div>
        </div>
        {session && (
          <Button variant="outline" onClick={() => setShowForm(!showForm)}>
            Write a Review
          </Button>
        )}
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardContent className="space-y-4 pt-6">
            <div>
              <Label>Rating</Label>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => setNewRating(star)} className="text-2xl">
                    {star <= newRating ? "★" : "☆"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="review-title">Title</Label>
              <input
                id="review-title"
                className="w-full mt-1 rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="review-comment">Review</Label>
              <Textarea
                id="review-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience..."
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSubmitReview}>Submit Review</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border-b pb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < review.rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                  ))}
                </div>
                <span className="font-medium">{review.user?.name || "Anonymous"}</span>
              </div>
              {review.title && <p className="font-medium">{review.title}</p>}
              {review.comment && <p className="text-muted-foreground mt-1">{review.comment}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
