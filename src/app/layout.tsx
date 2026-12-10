import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { EditorialCurtain } from "@/components/ui/EditorialCurtain";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ATELIER NOIR | Objects for Considered Living",
    template: "%s | ATELIER NOIR",
  },
  description:
    "ATELIER NOIR is a luxury furniture e-commerce concept and digital showroom celebrating architectural minimalism, solid timber, and natural stone.",
  openGraph: {
    title: "ATELIER NOIR | Objects for Considered Living",
    description:
      "Architectural furniture crafted from solid timber, honed Roman travertine, and natural Belgian textiles.",
    type: "website",
    siteName: "ATELIER NOIR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-charcoal antialiased">
        <EditorialCurtain />
        <ScrollProgress />
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </StoreProvider>
      </body>
    </html>
  );
}
