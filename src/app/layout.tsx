import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const TITLE = `Tạo web Bán hàng F&B đồng bộ Kiot Việt cực dễ | ${site.brand}`;
const DESCRIPTION =
  "Tạo web bán hàng đồng bộ sản phẩm, giá bán của bạn & triển khai affiliate dễ dàng với KOL, KOCs ngay hôm nay.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: site.brand,
  keywords: [
    "KiotViet",
    "F&B",
    "POS",
    "đồng bộ KiotViet",
    "affiliate KOL",
    "affiliate KOC",
    "web bán hàng F&B",
    "SaaS F&B Việt Nam",
    "bún",
    "trà sữa",
    "bánh mì",
    "cafe",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: site.url,
    siteName: site.brand,
    title: "Tạo web Bán hàng F&B đồng bộ Kiot Việt cực dễ",
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: site.tagline,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tạo web Bán hàng F&B đồng bộ Kiot Việt cực dễ",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff6b35",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: site.brand,
    description: DESCRIPTION,
    brand: { "@type": "Brand", name: site.brand },
    image: `${site.url}/og-image.png`,
    url: site.url,
    offers: {
      "@type": "Offer",
      url: site.url,
      availability: "https://schema.org/PreOrder",
      priceCurrency: "VND",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: "Contact for quote — closed beta whitelist",
      },
    },
  };

  return (
    <html lang="vi" className={display.variable}>
      <body className="min-h-screen bg-background text-foreground">
        <Analytics />
        {children}
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
