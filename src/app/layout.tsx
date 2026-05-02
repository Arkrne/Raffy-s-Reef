import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LiveChatWidget } from "@/components/layout/LiveChatWidget";
import { RESORT_INFO } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${RESORT_INFO.name} | The Peak of Coastal Luxury`,
  description: `Experience the unreachable peace of ${RESORT_INFO.name}. A hyper-private marine sanctuary in Lian, Batangas.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#050505] text-slate-200">
        <Navbar />
        <main className="flex-grow overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <LiveChatWidget />
      </body>
    </html>
  );
}
