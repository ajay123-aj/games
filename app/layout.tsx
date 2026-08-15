import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollTop from "@/components/ScrollTop";
import { downloadOrigin, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "IV77",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  icons: {
    icon: [{ url: "/img/logo-64.jpg", sizes: "any" }],
    apple: [{ url: "/img/logo-256.jpg" }],
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    siteName: "IV77",
    images: [{ url: "/img/logo-512.jpg", width: 512, height: 512 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a5fb4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href={downloadOrigin} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>

        <SiteHeader />

        <main className="site-main" id="main">
          <div className="container">
            <article className="content">{children}</article>
          </div>
        </main>

        <SiteFooter />

        <ScrollTop />
      </body>
    </html>
  );
}
