"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const priceRanges = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "Over $200", min: 200, max: 999999 },
];

export function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page");
      router.push(`/products?${params.toString()}`);
    },
    [router, searchParams],
  );

  const clearFilters = () => {
    router.push("/products");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>Clear All</Button>
      </div>
      <Separator />
      <Accordion type="multiple" defaultValue={["price"]}>
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {priceRanges.map((range) => {
                const isActive =
                  searchParams.get("minPrice") === String(range.min) &&
                  searchParams.get("maxPrice") === String(range.max);
                return (
                  <button
                    key={range.label}
                    onClick={() => {
                      if (isActive) {
                        updateFilter("minPrice", "");
                        updateFilter("maxPrice", "");
                      } else {
                        updateFilter("minPrice", String(range.min));
                        updateFilter("maxPrice", String(range.max));
                      }
                    }}
                    className={`flex items-center gap-2 text-sm w-full text-left py-1 hover:text-primary ${
                      isActive ? "text-primary font-medium" : ""
                    }`}
                  >
                    <Checkbox checked={isActive} />
                    {range.label}
                  </button>
                );
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
