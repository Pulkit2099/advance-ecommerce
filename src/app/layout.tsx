import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";
import { ProvidersWrapper } from "@/components/layout/providers-wrapper";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EcomStore - Your One-Stop Shop",
    template: "%s | EcomStore",
  },
  description: "Discover the best products at amazing prices. Shop electronics, clothing, home goods and more.",
  keywords: ["ecommerce", "shop", "online store", "products"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "EcomStore",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ProvidersWrapper>
          <Providers>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </Providers>
        </ProvidersWrapper>
      </body>
    </html>
  );
}
