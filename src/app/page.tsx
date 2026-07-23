import { Metadata } from "next";
import { HeroBanner } from "@/components/home/hero-banner";
import { FeaturedProducts } from "@/components/home/featured-products";
import { CategoryGrid } from "@/components/home/category-grid";
import { FlashSale } from "@/components/home/flash-sale";
import { TrendingProducts } from "@/components/home/trending-products";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";
import { Brands } from "@/components/home/brands";

export const metadata: Metadata = {
  title: "EcomStore - Shop the Best Products",
  description: "Discover amazing products at great prices. Electronics, fashion, home goods and more.",
};

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div>
      <HeroBanner />
      <CategoryGrid />
      <FeaturedProducts />
      <FlashSale />
      <TrendingProducts />
      <Testimonials />
      <Brands />
      <Newsletter />
    </div>
  );
}
