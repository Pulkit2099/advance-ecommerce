"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Loader2, MapPin, Package, User } from "lucide-react";
import Link from "next/link";

interface AccountContentProps {
  user: {
    name: string | null;
    email: string | null;
    phone: string | null;
    addresses: {
      id: string;
      name: string;
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
      isDefault: boolean;
    }[];
  } | null;
}

export function AccountContent({ user }: AccountContentProps) {
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      toast({ title: "Profile updated" });
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={user?.email || ""} disabled />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Save Changes
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Addresses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {user?.addresses.map((addr) => (
              <div key={addr.id} className="p-3 border rounded-lg">
                <p className="font-medium">{addr.name} {addr.isDefault && <span className="text-xs bg-primary/10 px-2 py-0.5 rounded">Default</span>}</p>
                <p className="text-sm text-muted-foreground">{addr.street}, {addr.city}, {addr.state} {addr.postalCode}</p>
              </div>
            ))}
            {(!user?.addresses || user.addresses.length === 0) && <p className="text-muted-foreground text-sm">No addresses saved</p>}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Link href="/orders">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center gap-3 pt-6">
              <Package className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">My Orders</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/wishlist">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center gap-3 pt-6">
              <span className="text-lg">❤️</span>
              <span className="font-medium">My Wishlist</span>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
