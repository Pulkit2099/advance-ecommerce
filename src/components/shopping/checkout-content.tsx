"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema, type CheckoutInput } from "@/lib/validators";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export function CheckoutContent() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const [isLoading, setIsLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = getTotal();
  const shipping = subtotal >= 9900 ? 0 : 999;
  const total = subtotal + shipping - discount;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "STRIPE", shippingCountry: "US" },
  });

  const paymentMethod = watch("paymentMethod");

  const applyCoupon = async () => {
    if (!couponCode) return;
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });
      const data = await res.json();
      if (data.discount) {
        setDiscount(data.discount);
        toast({ title: "Coupon applied!" });
      } else {
        toast({ title: "Invalid coupon", variant: "destructive" });
      }
    } catch {
      toast({ title: "Failed to validate coupon", variant: "destructive" });
    }
  };

  const onSubmit = async (data: CheckoutInput) => {
    if (items.length === 0) {
      toast({ title: "Cart is empty", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items: items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
          couponCode: couponCode || undefined,
          subtotal,
          shippingCost: shipping,
          discount,
          total,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Order failed");
      }
      const order = await res.json();
      clearCart();
      router.push(`/orders/${order.orderNumber}`);
      toast({ title: "Order placed successfully!" });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to place order",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground mb-6">Your cart is empty</p>
        <Button asChild>
          <Link href="/products">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Shipping Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="shippingName">Full Name *</Label>
                <Input id="shippingName" {...register("shippingName")} />
                {errors.shippingName && <p className="text-sm text-destructive">{errors.shippingName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="shippingPhone">Phone</Label>
                <Input id="shippingPhone" {...register("shippingPhone")} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="shippingStreet">Street Address *</Label>
              <Input id="shippingStreet" {...register("shippingStreet")} />
              {errors.shippingStreet && <p className="text-sm text-destructive">{errors.shippingStreet.message}</p>}
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="shippingCity">City *</Label>
                <Input id="shippingCity" {...register("shippingCity")} />
                {errors.shippingCity && <p className="text-sm text-destructive">{errors.shippingCity.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="shippingState">State *</Label>
                <Input id="shippingState" {...register("shippingState")} />
                {errors.shippingState && <p className="text-sm text-destructive">{errors.shippingState.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="shippingZip">ZIP Code *</Label>
                <Input id="shippingZip" {...register("shippingZip")} />
                {errors.shippingZip && <p className="text-sm text-destructive">{errors.shippingZip.message}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) => setValue("paymentMethod", value as CheckoutInput["paymentMethod"])}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="STRIPE" id="stripe" />
                <Label htmlFor="stripe" className="flex-1 cursor-pointer">Credit/Debit Card (Stripe)</Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="COD" id="cod" />
                <Label htmlFor="cod" className="flex-1 cursor-pointer">Cash on Delivery</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              {...register("notes")}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm min-h-[80px]"
              placeholder="Optional notes for your order..."
            />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <div className="border rounded-xl p-6 space-y-4 sticky top-24">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <div className="max-h-48 overflow-y-auto space-y-3">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
                <span className="truncate flex-1 mr-2">{item.name} × {item.quantity}</span>
                <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <Separator />
          <div className="flex gap-2">
            <Input
              placeholder="Coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            />
            <Button type="button" variant="outline" onClick={applyCoupon}>Apply</Button>
          </div>
          <Separator />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Place Order"}
          </Button>
        </div>
      </div>
    </form>
  );
}
