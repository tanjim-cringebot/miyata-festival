import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Miyata Festival | A Celebration of Nature, Music, and Community",
  description: "Join us at Miyata Festival, a magical celebration of nature, music, and community set in the beautiful Miyata Forest Preserve, Japan. July 15-17, 2024.",
  keywords: "Miyata Festival, Japan, forest, nature, music festival, community, outdoor event",
  openGraph: {
    title: "Miyata Festival | A Celebration of Nature, Music, and Community",
    description: "Join us at Miyata Festival, a magical celebration of nature, music, and community set in the beautiful Miyata Forest Preserve, Japan.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
