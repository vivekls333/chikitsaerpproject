import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { GSC_VERIFICATION, SITE_URL } from "@/lib/env";
import siteSettings from "@/content/seed/siteSettings.json";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  // Small labels only: not worth competing with the CSS and H1 font for early bandwidth.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteSettings.defaultSeo.title, template: "%s | Chikitsa ERP" },
  description: siteSettings.defaultSeo.description,
  applicationName: "Chikitsa ERP",
  ...(GSC_VERIFICATION && { verification: { google: GSC_VERIFICATION } }),
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {/* Marks JS as available before first paint; reveal hiding is scoped to html.js (no-JS shows everything). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
