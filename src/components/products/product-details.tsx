"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { Heart, ShoppingBag, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ProductDetailsProps {
  product: {
    id: string;
    name: string;
    price: number;
    salePrice: number | null;
    description: string | null;
    rating: number;
    numReviews: number;
    soldCount: number;
    images: { id: string; url: string; alt: string | null }[];
    variants: { id: string; name: string; price: number; salePrice: number | null; stock: number; options: Record<string, unknown> | null }[];
    brand: { name: string } | null;
    inventory: { quantity: number } | null;
  };
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.hasItem(product.id));

  const variant = product.variants.find((v) => v.id === selectedVariant);
  const currentPrice = variant?.salePrice || variant?.price || product.salePrice || product.price;
  const originalPrice = variant ? variant.price : product.price;
  const stock = variant?.stock ?? product.inventory?.quantity ?? 0;
  const discount = product.salePrice ? calculateDiscount(product.price, product.salePrice) : 0;

  const handleAddToCart = () => {
    if (stock < quantity) {
      toast({ title: "Out of stock", variant: "destructive" });
      return;
    }
    addItem({
      productId: product.id,
      variantId: variant?.id,
      name: product.name + (variant ? ` - ${variant.name}` : ""),
      price: currentPrice,
      image: product.images[selectedImage]?.url || "",
      stock,
      quantity,
    });
    toast({ title: "Added to cart" });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="aspect-square overflow-hidden rounded-xl bg-muted">
          <img
            src={product.images[selectedImage]?.url || "/placeholder.png"}
            alt={product.images[selectedImage]?.alt || product.name}
            className="h-full w-full object-cover"
          />
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {product.images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setSelectedImage(i)}
                className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                  i === selectedImage ? "border-primary" : "border-transparent"
                }`}
              >
                <img src={img.url} alt={img.alt || ""} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {product.brand && <p className="text-sm text-muted-foreground">{product.brand.name}</p>}
        <h1 className="text-3xl font-bold">{product.name}</h1>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < Math.round(product.rating) ? "text-yellow-400" : "text-gray-300"}>★</span>
            ))}
            <span className="text-sm text-muted-foreground ml-1">({product.numReviews} reviews)</span>
          </div>
          <span className="text-sm text-muted-foreground">{product.soldCount} sold</span>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold">{formatPrice(currentPrice)}</span>
          {originalPrice > currentPrice && (
            <>
              <span className="text-xl text-muted-foreground line-through">{formatPrice(originalPrice)}</span>
              <Badge variant="destructive">-{discount}%</Badge>
            </>
          )}
        </div>

        {product.description && (
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        )}

        {product.variants.length > 0 && (
          <div className="space-y-3">
            <p className="font-medium">Variant: {variant?.name || "Select"}</p>
            <Select value={selectedVariant || ""} onValueChange={setSelectedVariant}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select variant" />
              </SelectTrigger>
              <SelectContent>
                {product.variants.map((v) => (
                  <SelectItem key={v.id} value={v.id} disabled={v.stock === 0}>
                    {v.name} - {formatPrice(v.salePrice || v.price)} {v.stock === 0 && "(Out of stock)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center border rounded-md">
            <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.min(stock, quantity + 1))}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">{stock} in stock</span>
        </div>

        <div className="flex gap-3">
          <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={stock === 0}>
            <ShoppingBag className="h-5 w-5 mr-2" />
            {stock === 0 ? "Out of Stock" : "Add to Cart"}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => toggleItem(product.id)}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
          <div className="flex items-center gap-2 text-sm">
            <Truck className="h-5 w-5 text-muted-foreground" />
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Shield className="h-5 w-5 text-muted-foreground" />
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <RotateCcw className="h-5 w-5 text-muted-foreground" />
            <span>Easy Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
