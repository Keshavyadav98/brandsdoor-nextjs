import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import RevealObserver from "@/components/RevealObserver";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Website Designing Company in Noida, Web Development Delhi | The Brands Door",
    template: "%s | The Brands Door",
  },
  description:
    "Brands Doors is a leading website designing company in Noida and Delhi. Brands Doors provides services like Web designing, Web development, SEO, Google Ads, PPC and etc.",
  keywords: ["Website Designing Company in Noida", "Web Development Delhi"],
};

export const viewport: Viewport = { themeColor: "#e10f17" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <RevealObserver />
      </body>
    </html>
  );
}
