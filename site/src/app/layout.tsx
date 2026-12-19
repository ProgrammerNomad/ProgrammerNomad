import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BackgroundAmbient } from "@/components/layout/BackgroundAmbient";
import { PersonJsonLd, WebSiteJsonLd } from "@/lib/seo/json-ld";
import { PlausibleAnalytics } from "@/components/analytics/PlausibleAnalytics";
import { rootMetadata } from "@/lib/seo/metadata";
import "./globals.css";
import "./atlas.css";
import "./v3.css";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { getSearchIndex } from "@/lib/content/search-index";
import { ExpeditionIntro } from "@/components/home/ExpeditionIntro";

const themeBootstrap = `try { var storedTheme = localStorage.getItem("nomad-programmer-theme"); document.documentElement.dataset.theme = storedTheme === "light" ? "light" : "dark"; } catch (_) {}
try {
  if (location.pathname === "/" && !location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      (!sessionStorage.getItem("nomad-expedition-v2") || new URLSearchParams(location.search).has("intro"))) {
    document.documentElement.dataset.expedition = "start";
    setTimeout(function () { delete document.documentElement.dataset.expedition; }, 4200);
  }
} catch (_) {}`;

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = rootMetadata;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchRecords = await getSearchIndex();
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} min-h-screen bg-canvas text-paper antialiased`}
      >
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {themeBootstrap}
        </Script>
        <ExpeditionIntro />
        <BackgroundAmbient />
        <div className="relative z-10">
          <PersonJsonLd />
          <WebSiteJsonLd />
          <PlausibleAnalytics />
          <SiteHeader>
            <GlobalSearch records={searchRecords} />
          </SiteHeader>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
