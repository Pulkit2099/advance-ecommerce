"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlist-store";
import { ProductCard } from "@/components/products/product-card";
import { Heart } from "lucide-react";

export function WishlistContent() {
  const items = useWishlistStore((s) => s.items);
  const [products, setProducts] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (items.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    Promise.all(
      items.map((id) => fetch(`/api/products/${id}`).then((r) => r.json())),
    )
      .then((data) => setProducts(data.map((d: { data: unknown }) => d.data).filter(Boolean)))
      .finally(() => setLoading(false));
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
        <p className="text-muted-foreground mb-6">Save items you love for later</p>
        <Button asChild>
          <Link href="/products">Discover Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map((product: unknown) => (
        <ProductCard key={(product as { id: string }).id} product={product as Parameters<typeof ProductCard>[0]["product"]} />
      ))}
    </div>
  );
}
