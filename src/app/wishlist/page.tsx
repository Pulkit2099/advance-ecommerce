import { Metadata } from "next";
import { WishlistContent } from "@/components/shopping/wishlist-content";

export const metadata: Metadata = {
  title: "Wishlist",
};

export default function WishlistPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      <WishlistContent />
    </div>
  );
}
