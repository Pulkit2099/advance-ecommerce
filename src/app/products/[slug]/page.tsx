import { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/prisma";
import { ProductDetails } from "@/components/products/product-details";
import { ProductReviews } from "@/components/products/product-reviews";
import { RelatedProducts } from "@/components/products/related-products";
import { SITE_URL } from "@/lib/constants";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({
    where: { slug },
    select: { name: true, description: true, images: { take: 1 } },
  });

  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description?.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description?.slice(0, 160) || "",
      images: product.images[0] ? [product.images[0].url] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await db.product.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { position: "asc" } },
      variants: { where: { isActive: true } },
      category: true,
      brand: true,
      inventory: true,
      reviews: { where: { isApproved: true }, include: { user: { select: { name: true, image: true } } }, orderBy: { createdAt: "desc" } },
    },
  });

  if (!product || !product.isActive) notFound();

  const productData = {
    ...product,
    variants: product.variants.map((v) => ({
      ...v,
      options: (() => { try { return JSON.parse(v.options); } catch { return null; } })(),
    })),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetails product={productData as Parameters<typeof ProductDetails>[0]["product"]} />
      <div className="mt-16">
        <ProductReviews productId={product.id} reviews={product.reviews} rating={product.rating} numReviews={product.numReviews} />
      </div>
      <div className="mt-16">
        <RelatedProducts categoryId={product.categoryId} productId={product.id} />
      </div>
    </div>
  );
}
