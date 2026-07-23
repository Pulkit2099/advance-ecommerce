import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { hash } from "bcryptjs";
import path from "path";

const dbPath = path.resolve(process.cwd(), "prisma", "dev.db");
const adapter = new PrismaLibSql({
  url: `file:${dbPath}`,
});
const prisma = new PrismaClient({ adapter });

const IMG = {
  headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
  smartwatch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
  usbcHub: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&h=600&fit=crop",
  tshirt: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
  jeans: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
  jacket: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop",
  plantPots: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop",
  deskLamp: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop",
  yogaMat: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop",
  runningShoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
  faceSerum: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
  keyboard: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&h=600&fit=crop",
  book1: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop",
  book2: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&h=600&fit=crop",
  book3: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&h=600&fit=crop",
  book4: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=600&h=600&fit=crop",

  catElectronics: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=300&fit=crop",
  catClothing: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop",
  catHomeGarden: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
  catSports: "https://images.unsplash.com/photo-1461896836934-bd45ba8bcf9b?w=400&h=300&fit=crop",
  catBeauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
  catBooks: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop",

  brandTechPro: "https://img.logoipsum.com/281.svg",
  brandStyleHub: "https://img.logoipsum.com/219.svg",
  brandHomePlus: "https://img.logoipsum.com/243.svg",
  brandSportZone: "https://img.logoipsum.com/293.svg",

  bannerSummer: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&h=400&fit=crop",
  bannerTech: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=400&fit=crop",
  bannerFashion: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
};

const productImages: Record<string, string[]> = {
  "wireless-bluetooth-headphones": [IMG.headphones, "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop"],
  "smart-watch-pro": [IMG.smartwatch, "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&h=600&fit=crop"],
  "usb-c-hub-adapter": [IMG.usbcHub, "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&h=600&fit=crop&q=80"],
  "premium-cotton-tshirt": [IMG.tshirt, "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=600&fit=crop"],
  "slim-fit-jeans": [IMG.jeans, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&q=80"],
  "winter-jacket": [IMG.jacket, "https://images.unsplash.com/photo-1544923246-77307dd270b3?w=600&h=600&fit=crop"],
  "ceramic-plant-pot-set": [IMG.plantPots, "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=600&fit=crop"],
  "led-desk-lamp": [IMG.deskLamp, "https://images.unsplash.com/photo-1534073737927-85f1ebff1f5d?w=600&h=600&fit=crop"],
  "yoga-mat-premium": [IMG.yogaMat, "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop"],
  "running-shoes-elite": [IMG.runningShoes, "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop"],
  "organic-face-serum": [IMG.faceSerum, "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop"],
  "mechanical-keyboard-rgb": [IMG.keyboard, "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&h=600&fit=crop"],
  "atomic-habits": [IMG.book1, "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=600&fit=crop"],
  "deep-work": [IMG.book2, "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=600&h=600&fit=crop"],
  "the-psychology-of-money": [IMG.book3, "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop"],
  "zero-to-one": [IMG.book4, "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=600&h=600&fit=crop"],
};

async function main() {
  console.log("Seeding database...");

  const adminPassword = await hash("admin123", 12);
  const userPassword = await hash("password123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@ecommerce.com" },
    update: {},
    create: {
      email: "admin@ecommerce.com",
      name: "Admin User",
      password: adminPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@ecommerce.com" },
    update: {},
    create: {
      email: "customer@ecommerce.com",
      name: "John Customer",
      password: userPassword,
      role: "CUSTOMER",
      emailVerified: new Date(),
    },
  });

  console.log(`Created users: ${admin.email}, ${customer.email}`);

  const categoryData = [
    { slug: "electronics", name: "Electronics", image: IMG.catElectronics },
    { slug: "clothing", name: "Clothing", image: IMG.catClothing },
    { slug: "home-garden", name: "Home & Garden", image: IMG.catHomeGarden },
    { slug: "sports", name: "Sports", image: IMG.catSports },
    { slug: "beauty", name: "Beauty", image: IMG.catBeauty },
    { slug: "books", name: "Books", image: IMG.catBooks },
  ];

  const categories = await Promise.all(
    categoryData.map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: { image: c.image },
        create: { name: c.name, slug: c.slug, image: c.image },
      })
    )
  );

  console.log(`Created ${categories.length} categories`);

  const brandData = [
    { slug: "techpro", name: "TechPro", logo: IMG.brandTechPro },
    { slug: "stylehub", name: "StyleHub", logo: IMG.brandStyleHub },
    { slug: "homeplus", name: "HomePlus", logo: IMG.brandHomePlus },
    { slug: "sportzone", name: "SportZone", logo: IMG.brandSportZone },
  ];

  const brands = await Promise.all(
    brandData.map((b) =>
      prisma.brand.upsert({
        where: { slug: b.slug },
        update: { logo: b.logo },
        create: { name: b.name, slug: b.slug, logo: b.logo },
      })
    )
  );

  console.log(`Created ${brands.length} brands`);

  const products = [
    { name: "Wireless Bluetooth Headphones", slug: "wireless-bluetooth-headphones", price: 7999, salePrice: 5999, categoryId: categories[0].id, brandId: brands[0].id, isFeatured: true, isNew: true, rating: 4.5, numReviews: 128, soldCount: 342, description: "Premium wireless headphones with active noise cancellation and 30-hour battery life." },
    { name: "Smart Watch Pro", slug: "smart-watch-pro", price: 19999, salePrice: 14999, categoryId: categories[0].id, brandId: brands[0].id, isFeatured: true, rating: 4.3, numReviews: 89, soldCount: 201, description: "Advanced smartwatch with health tracking, GPS, and water resistance." },
    { name: "USB-C Hub Adapter", slug: "usb-c-hub-adapter", price: 3499, categoryId: categories[0].id, brandId: brands[0].id, rating: 4.1, numReviews: 56, soldCount: 189, description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader." },
    { name: "Premium Cotton T-Shirt", slug: "premium-cotton-tshirt", price: 2999, categoryId: categories[1].id, brandId: brands[1].id, isFeatured: true, rating: 4.6, numReviews: 234, soldCount: 567, description: "Ultra-soft 100% organic cotton t-shirt available in multiple colors." },
    { name: "Slim Fit Jeans", slug: "slim-fit-jeans", price: 4999, salePrice: 3999, categoryId: categories[1].id, brandId: brands[1].id, rating: 4.2, numReviews: 178, soldCount: 423, description: "Modern slim fit jeans with stretch comfort and fade resistance." },
    { name: "Winter Jacket", slug: "winter-jacket", price: 8999, salePrice: 6999, categoryId: categories[1].id, brandId: brands[1].id, isFeatured: true, isNew: true, rating: 4.7, numReviews: 45, soldCount: 156, description: "Warm and water-resistant winter jacket with fleece lining." },
    { name: "Ceramic Plant Pot Set", slug: "ceramic-plant-pot-set", price: 2499, categoryId: categories[2].id, brandId: brands[2].id, rating: 4.4, numReviews: 67, soldCount: 198, description: "Set of 3 handcrafted ceramic plant pots in modern design." },
    { name: "LED Desk Lamp", slug: "led-desk-lamp", price: 3999, categoryId: categories[2].id, brandId: brands[2].id, isFeatured: true, rating: 4.5, numReviews: 112, soldCount: 289, description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures." },
    { name: "Yoga Mat Premium", slug: "yoga-mat-premium", price: 4499, salePrice: 3499, categoryId: categories[3].id, brandId: brands[3].id, rating: 4.8, numReviews: 201, soldCount: 445, description: "Non-slip premium yoga mat with alignment lines and carrying strap." },
    { name: "Running Shoes Elite", slug: "running-shoes-elite", price: 11999, salePrice: 9999, categoryId: categories[3].id, brandId: brands[3].id, isFeatured: true, rating: 4.6, numReviews: 156, soldCount: 334, description: "Lightweight running shoes with responsive cushioning and breathable mesh." },
    { name: "Organic Face Serum", slug: "organic-face-serum", price: 3499, categoryId: categories[4].id, rating: 4.3, numReviews: 89, soldCount: 223, description: "Vitamin C and hyaluronic acid face serum for radiant skin." },
    { name: "Mechanical Keyboard RGB", slug: "mechanical-keyboard-rgb", price: 8999, salePrice: 6999, categoryId: categories[0].id, brandId: brands[0].id, isNew: true, rating: 4.7, numReviews: 67, soldCount: 178, description: "Full-size mechanical keyboard with RGB backlighting and Cherry MX switches." },
    { name: "Atomic Habits", slug: "atomic-habits", price: 1499, salePrice: 1199, categoryId: categories[5].id, isFeatured: true, rating: 4.9, numReviews: 1542, soldCount: 8903, description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear. The #1 New York Times bestseller." },
    { name: "Deep Work", slug: "deep-work", price: 1399, salePrice: 1099, categoryId: categories[5].id, isFeatured: true, rating: 4.7, numReviews: 892, soldCount: 3456, description: "Rules for Focused Success in a Distracted World by Cal Newport. Master the skill of deep concentration." },
    { name: "The Psychology of Money", slug: "the-psychology-of-money", price: 1599, categoryId: categories[5].id, isNew: true, rating: 4.8, numReviews: 1203, soldCount: 5678, description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel. Discover how money works." },
    { name: "Zero to One", slug: "zero-to-one", price: 1299, categoryId: categories[5].id, rating: 4.6, numReviews: 678, soldCount: 2901, description: "Notes on Startups, or How to Build the Future by Peter Thiel. Build the companies of tomorrow." },
  ];

  for (const product of products) {
    const urls = productImages[product.slug] || [IMG.headphones];
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        isActive: true,
        images: {
          create: urls.map((url, i) => ({
            url,
            alt: `${product.name} - Image ${i + 1}`,
            position: i,
          })),
        },
        inventory: { create: { quantity: Math.floor(Math.random() * 100) + 10, trackInventory: true } },
      },
    });
  }

  console.log(`Created ${products.length} products with images`);

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      description: "10% off your first order",
      discount: 10,
      isPercent: true,
      minPurchase: 10000,
      usageLimit: 1000,
    },
  });

  await prisma.coupon.upsert({
    where: { code: "SAVE20" },
    update: {},
    create: {
      code: "SAVE20",
      description: "$20 off orders over $50",
      discount: 2000,
      isPercent: false,
      minPurchase: 5000,
      usageLimit: 500,
    },
  });

  const existingBanner = await prisma.banner.findFirst();
  if (existingBanner) {
    await prisma.banner.update({
      where: { id: existingBanner.id },
      data: {
        title: "Summer Sale - Up to 50% Off",
        subtitle: "Limited time offer on selected items",
        image: IMG.bannerSummer,
        link: "/products",
      },
    });
  } else {
    await prisma.banner.create({
      data: {
        title: "Summer Sale - Up to 50% Off",
        subtitle: "Limited time offer on selected items",
        image: IMG.bannerSummer,
        link: "/products",
        position: 0,
        isActive: true,
      },
    });
  }

  const existingBanner2 = await prisma.banner.findFirst({ where: { title: "Tech Deals" } });
  if (!existingBanner2) {
    await prisma.banner.create({
      data: {
        title: "Tech Deals",
        subtitle: "Latest gadgets at unbeatable prices",
        image: IMG.bannerTech,
        link: "/products?category=electronics",
        position: 1,
        isActive: true,
      },
    });
  }

  const existingBanner3 = await prisma.banner.findFirst({ where: { title: "New Arrivals in Fashion" } });
  if (!existingBanner3) {
    await prisma.banner.create({
      data: {
        title: "New Arrivals in Fashion",
        subtitle: "Explore the latest trends in clothing",
        image: IMG.bannerFashion,
        link: "/products?category=clothing",
        position: 2,
        isActive: true,
      },
    });
  }

  console.log("Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
