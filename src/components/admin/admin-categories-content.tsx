"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Plus, Trash2 } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  _count: { products: number };
  children: { id: string; name: string; slug: string; _count: { products: number } }[];
}

export function AdminCategoriesContent({ categories: initial }: { categories: Category[] }) {
  const [categories, setCategories] = useState(initial);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");

  const handleAdd = async () => {
    if (!name || !slug) return;
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug }),
      });
      const cat = await res.json();
      setCategories([...categories, { ...cat, _count: { products: 0 }, children: [] }]);
      setName("");
      setSlug("");
      toast({ title: "Category created" });
    } catch {
      toast({ title: "Failed", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="Category name" value={name} onChange={(e) => { setName(e.target.value); setSlug(e.target.value.toLowerCase().replace(/[^\w]+/g, "-")); }} />
        <Button onClick={handleAdd}><Plus className="h-4 w-4 mr-2" /> Add</Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <Card key={cat.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{cat._count.products} products • {cat.slug}</p>
                </div>
              </div>
              {cat.children.length > 0 && (
                <div className="mt-3 pl-4 border-l space-y-1">
                  {cat.children.map((child) => (
                    <p key={child.id} className="text-sm text-muted-foreground">{child.name} ({child._count.products})</p>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
