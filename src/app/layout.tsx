import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { AnimateCursor } from "@/components/ui/animate-cursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AGENCY_BRAND } from "@/lib/agency-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${AGENCY_BRAND.name} | Local Social Media Marketing Agency`,
    template: `%s | ${AGENCY_BRAND.name}`,
  },
  description:
    "Done-for-you local social media management, on-site short-form Reels, Google Business optimization, and DM conversion for multi-district brick-and-mortar and service businesses.",
};

/**
 * Root application layout with optimized Google fonts, reduced-motion support, and persistent chrome.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
          <AnimateCursor enableCursorFollow={false} />
        </MotionProvider>
      </body>
    </html>
  );
}
