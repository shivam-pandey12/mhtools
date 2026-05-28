import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AnalyticsPageView } from "@/components/analytics/analytics-page-view";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { Providers } from "@/components/layout/providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "MH Tools - Fast Everyday Tools",
    template: "%s | MH Tools"
  },
  description:
    "A premium MH HORIZON library of fast, useful everyday tools for students, creators, developers, writers, and normal users.",
  openGraph: {
    title: "MH Tools - Fast Everyday Tools",
    description:
      "Use fast text, developer, SEO, and fun tools without login. A MH HORIZON Product.",
    url: siteConfig.siteUrl,
    siteName: "MH Tools",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 1200,
        alt: "MH Tools logo"
      }
    ]
  },
  twitter: {
    card: "summary",
    title: "MH Tools - Fast Everyday Tools",
    description:
      "A premium MH HORIZON library of fast, useful everyday tools for students, creators, developers, writers, and normal users.",
    images: ["/logo.png"]
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png"
  },
  verification: siteConfig.gscVerification ? { google: siteConfig.gscVerification } : undefined,
  alternates: {
    canonical: siteConfig.siteUrl
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e8" },
    { media: "(prefers-color-scheme: dark)", color: "#15110d" }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
        <GoogleAnalytics />
        <AnalyticsPageView />
      </body>
    </html>
  );
}
