import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import PushRegistration from "@/components/PushRegistration";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Komrade Plug — Campus events, plugged in.",
  description: "Discover, post, and share events happening at your university.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-dark text-white">
      <body className={`${inter.className} bg-dark antialiased`}>
        <PushRegistration />
        <div className="flex flex-col min-h-screen max-w-[1440px] mx-auto relative shadow-2xl shadow-black/50 overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
