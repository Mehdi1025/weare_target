import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/motion/Providers";
import { JsonLd } from "@/components/seo/JsonLd";
import { jsonLdGraph, professionalServiceSchema, webSiteSchema } from "@/lib/schema";

/** Police d'affichage maison DripMyCard (titres de l'étude de cas, minuscules uniquement) */
const dmcDisplay = localFont({
  src: "../fonts/dmc-display.woff2",
  variable: "--font-dmc-display",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | Target Agency Mulhouse`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og.jpg"] },
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/brand/logo-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon-48.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
  colorScheme: "dark",
};

const globalJsonLd = jsonLdGraph(professionalServiceSchema(), webSiteSchema());

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={dmcDisplay.variable} suppressHydrationWarning>
      <body className="grain min-h-dvh">
        <JsonLd data={globalJsonLd} />
        {/* Hors arbre React head : évite l’hydratation + flash préloader (voir public/intro-boot.js) */}
        <Script src="/intro-boot.js" strategy="beforeInteractive" />
        <a
          href="#contenu"
          className="sr-only z-[70] rounded-full bg-accent px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Providers>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
