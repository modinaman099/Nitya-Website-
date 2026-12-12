import type { Metadata, Viewport } from "next";
import { Albert_Sans, Cormorant_Garamond } from "next/font/google";
import { site } from "@/config/site";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Reveal } from "@/components/Reveal";
import "@/styles/site.css";

// Display: Cormorant Garamond (one weight). Body: Albert Sans (two weights).
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"], variable: "--font-cormorant", display: "swap" });
const body = Albert_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-albert", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, candles for every hour`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/images/editorial/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f6f1ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before paint so reveals never flash; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Reveal />
        </StoreProvider>
      </body>
    </html>
  );
}
