import type { Metadata, Viewport} from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calpal",
  description: "Meal tracker for bulking and cutting",
  appleWebApp: {
    capable: true,        //allows iPhone open it fullscreen
    title: "Calpal",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-100 text-gray-900">
        {children}
        <BottomNav/>
      </body>
    </html>
  );
}
