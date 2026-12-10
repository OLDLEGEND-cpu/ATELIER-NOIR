import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { EditorialCurtain } from "@/components/ui/EditorialCurtain";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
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
