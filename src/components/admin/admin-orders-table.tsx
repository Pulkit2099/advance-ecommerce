"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

const ORDER_STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  createdAt: Date;
  user: { name: string | null; email: string | null } | null;
}

export function AdminOrdersTable({ orders: initialOrders }: { orders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);

  const updateStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, status } : o)));
      toast({ title: "Order updated" });
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED": return "success" as const;
      case "CANCELLED": return "destructive" as const;
      case "SHIPPED": return "default" as const;
      default: return "secondary" as const;
    }
  };

  return (
    <>
      {/* Desktop table */}
      <div className="border rounded-xl overflow-x-auto hidden md:block">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3 font-medium">Order</th>
              <th className="text-left p-3 font-medium">Customer</th>
              <th className="text-left p-3 font-medium">Date</th>
              <th className="text-left p-3 font-medium">Total</th>
              <th className="text-left p-3 font-medium">Status</th>
              <th className="text-right p-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-3 font-medium">#{order.orderNumber}</td>
                <td className="p-3">
                  <p>{order.user?.name || "Unknown"}</p>
                  <p className="text-xs text-muted-foreground">{order.user?.email}</p>
                </td>
                <td className="p-3 text-muted-foreground">{format(new Date(order.createdAt), "MMM d, yyyy")}</td>
                <td className="p-3 font-bold">{formatPrice(order.total)}</td>
                <td className="p-3"><Badge variant={getStatusVariant(order.status)}>{order.status}</Badge></td>
                <td className="p-3 text-right">
                  <Select value={order.status} onValueChange={(v) => updateStatus(order.id, v)}>
                    <SelectTrigger className="w-[140px] h-8"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ORDER_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {orders.map((order) => (
          <div key={order.id} className="border rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">#{order.orderNumber}</span>
              <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
            </div>
            <p className="text-sm">{order.user?.name || "Unknown"}</p>
            <p className="text-xs text-muted-foreground">{order.user?.email}</p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{format(new Date(order.createdAt), "MMM d, yyyy")}</span>
              <span className="font-bold">{formatPrice(order.total)}</span>
            </div>
            <Select value={order.status} onValueChange={(v) => updateStatus(order.id, v)}>
              <SelectTrigger className="w-full h-8"><SelectValue /></SelectTrigger>
              <SelectContent>
                {ORDER_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
    </>
  );
}
