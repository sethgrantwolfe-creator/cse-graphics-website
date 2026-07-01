import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});


export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "CSE Graphics | Event Signage Company for Sports & Live Events",
    template: "%s | CSE Graphics",
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "CSE Graphics | Event Signage Company for Sports & Live Events",
    description: siteConfig.description,
    images: [
      {
        url: "/images/cse-graphics-logo.png",
        width: 447,
        height: 447,
        alt: "CSE Graphics logo — Sign & Branding Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSE Graphics | Event Signage Company",
    description: siteConfig.description,
    images: ["/images/cse-graphics-logo.png"],
  },
  icons: {
    icon: "/images/cse-graphics-logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
