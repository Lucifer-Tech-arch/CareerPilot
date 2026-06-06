import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { CareerPilotChatWidget } from "@/components/chat/CareerPilotChatWidget";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CareerPilot - ReImagine Your Career with AI",
    template: "%s | Career Pilot",
  },
  description: "AI Powered Job Portal for smarter hiring and job search",
  icons: {
    icon: [{ url: "/fav.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
        <CareerPilotChatWidget />
      </body>
    </html>
  );
}
