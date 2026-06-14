import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "سيرة برو | SeerahPro - منشئ السيرة الذاتية الاحترافية",
  description: "أنشئ سيرتك الذاتية الاحترافية خلال دقائق مع معاينة مباشرة وتصدير PDF بجودة عالية. دعم كامل للغة العربية والإنجليزية.",
  keywords: ["CV", "Resume", "سيرة ذاتية", "منشئ السيرة الذاتية", "PDF", "احترافي"],
  authors: [{ name: "SeerahPro" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
