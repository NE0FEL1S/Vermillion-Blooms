import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { CartProvider } from "@/components/providers/CartProvider";
import { MoodProvider } from "@/components/providers/MoodProvider";
import { INTRO_SCRIPT } from "@/lib/intro";
import { DEFAULT_SCENE } from "@/lib/moods";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vermillion Blooms · Flowers for every mood, Cebu City",
  description:
    "Hand-tied bouquets for every feeling, delivered fresh across Metro Cebu. Order with your mobile number and pay securely with GCash.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-mood={DEFAULT_SCENE}
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* First visit: open the hero on Pink Peonies before first paint (lib/intro.ts). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="brand-blush min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-mood-deep focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <MoodProvider>
          <CartProvider>{children}</CartProvider>
        </MoodProvider>
      </body>
    </html>
  );
}
