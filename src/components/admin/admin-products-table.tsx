"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Pencil, Trash2, Plus } from "lucide-react";

interface Product {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  salePrice: number | null;
  isActive: boolean;
  isFeatured: boolean;
  category: { name: string } | null;
  brand: { name: string } | null;
  inventory: { quantity: number } | null;
}

export function AdminProductsTable({ products: initialProducts }: { products: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      setProducts(products.filter((p) => p.id !== id));
      toast({ title: "Product deleted" });
    } catch {
      toast({ title: "Failed to delete", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Input placeholder="Search products..." className="max-w-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Button asChild>
          <Link href="/admin/products/new"><Plus className="h-4 w-4 mr-2" /> Add Product</Link>
        </Button>
      </div>
      {/* Desktop table */}
      <div className="border rounded-xl overflow-x-auto hidden md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 font-medium">Product</th>
              <th className="text-left p-3 font-medium">SKU</th>
              <th className="text-left p-3 font-medium">Category</th>
              <th className="text-left p-3 font-medium">Price</th>
              <th className="text-left p-3 font-medium">Stock</th>
              <th className="text-left p-3 font-medium">Status</th>
              <th className="text-right p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-3">
                  <p className="font-medium">{product.name}</p>
                  {product.brand && <p className="text-xs text-muted-foreground">{product.brand.name}</p>}
                </td>
                <td className="p-3 text-muted-foreground">{product.sku || "-"}</td>
                <td className="p-3">{product.category?.name || "-"}</td>
                <td className="p-3">
                  <span className="font-bold">{formatPrice(product.salePrice || product.price)}</span>
                  {product.salePrice && <span className="text-xs text-muted-foreground line-through ml-1">{formatPrice(product.price)}</span>}
                </td>
                <td className="p-3">
                  <Badge variant={product.inventory && product.inventory.quantity < 10 ? "destructive" : "secondary"}>
                    {product.inventory?.quantity ?? 0}
                  </Badge>
                </td>
                <td className="p-3">
                  <Badge variant={product.isActive ? "success" : "secondary"}>
                    {product.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="p-3 text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/products/${product.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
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
        {filtered.map((product) => (
          <div key={product.id} className="border rounded-xl p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium">{product.name}</p>
                {product.brand && <p className="text-xs text-muted-foreground">{product.brand.name}</p>}
              </div>
              <div className="flex gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <Link href={`/admin/products/${product.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(product.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 text-sm">
              <span className="text-muted-foreground">SKU:</span>
              <span>{product.sku || "-"}</span>
              <span className="text-muted-foreground">Category:</span>
              <span>{product.category?.name || "-"}</span>
              <span className="text-muted-foreground">Price:</span>
              <span className="font-bold">{formatPrice(product.salePrice || product.price)}</span>
              <span className="text-muted-foreground">Stock:</span>
              <span>
                <Badge variant={product.inventory && product.inventory.quantity < 10 ? "destructive" : "secondary"}>
                  {product.inventory?.quantity ?? 0}
                </Badge>
              </span>
              <span className="text-muted-foreground">Status:</span>
              <span>
                <Badge variant={product.isActive ? "success" : "secondary"}>
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
