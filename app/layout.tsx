import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Yellowtail } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { IntroProvider } from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { studio } from "@/lib/content";

// Variable axes matter here: the display reveal animates font-stretch.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz", "wdth"],
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// The signature mark. One weight, one job — the logo lockup only.
const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://radlabs.design"),
  title: {
    default: `${studio.name} — Your brand, unboxed`,
    template: `%s — ${studio.name}`,
  },
  description:
    "Branding, websites, AI-powered growth marketing and merchandise. One senior team builds every part, so your brand holds together wherever it shows up. Delhi, London and Bangalore.",
  openGraph: {
    title: `${studio.name} — Your brand, unboxed`,
    description: studio.tagline,
    type: "website",
    images: ["/media/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0A18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geist.variable} ${yellowtail.variable}`}>
      <body className="grain bg-ink text-bone antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-5 focus:py-2 focus:text-[#0E0A18]"
        >
          Skip to content
        </a>
        <IntroProvider>
          <SmoothScroll>
            <Cursor />
            <Nav />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScroll>
        </IntroProvider>
      </body>
    </html>
  );
}
