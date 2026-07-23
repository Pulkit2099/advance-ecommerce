"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users, Tag, Image, Star } from "lucide-react";

const sidebarLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tag },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Customers", href: "/admin/users", icon: Users },
  { name: "Reviews", href: "/admin/reviews", icon: Star },
  { name: "Banners", href: "/admin/banners", icon: Image },
  { name: "Coupons", href: "/admin/coupons", icon: Tag },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="w-64 border-r bg-muted/30 hidden md:block">
        <div className="p-4">
          <h2 className="font-bold text-lg mb-4">Admin</h2>
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-accent transition-colors ${
                  pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href))
                    ? "bg-accent font-medium"
                    : ""
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <div className="flex-1 p-4 md:p-6">
        <nav className="md:hidden flex gap-1 overflow-x-auto pb-4 -mx-1 px-1 scrollbar-none">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-colors ${
                pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href))
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border hover:bg-accent"
              }`}
            >
              <link.icon className="h-3.5 w-3.5" />
              {link.name}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
