"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { formatPrice, calculateDiscount } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    salePrice?: number | null;
    rating?: number;
    numReviews?: number;
    isNew?: boolean;
    images?: { url: string; alt: string | null }[];
    brand?: { name: string } | null;
    inventory?: { quantity: number } | null;
    [key: string]: unknown;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.hasItem(product.id));
  const imageUrl = product.images?.[0]?.url || "/placeholder.png";
  const discount = product.salePrice ? calculateDiscount(product.price, product.salePrice) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.salePrice || product.price,
      image: imageUrl,
      stock: product.inventory?.quantity ?? 100,
    });
  };

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={imageUrl}
          alt={product.images?.[0]?.alt || product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
        {discount > 0 && (
          <Badge variant="destructive" className="absolute top-2 left-2">
            -{discount}%
          </Badge>
        )}
        {product.isNew && (
          <Badge className="absolute top-2 right-2 bg-green-500 hover:bg-green-600">New</Badge>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="icon" variant="secondary" className="h-8 w-8" onClick={handleAddToCart}>
            <ShoppingBag className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleItem(product.id);
            }}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        {product.brand && <p className="text-xs text-muted-foreground">{product.brand.name}</p>}
        <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-bold">{formatPrice(product.salePrice || product.price)}</span>
          {product.salePrice && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
          )}
        </div>
        {product.rating && product.rating > 0 && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>⭐ {product.rating?.toFixed(1)}</span>
            <span>({product.numReviews ?? 0})</span>
          </div>
        )}
      </div>
    </Link>
  );
}
