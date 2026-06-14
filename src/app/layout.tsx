import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "سيرة برو | SeerahPro - منشئ السيرة الذاتية الاحترافية",
  description: "أنشئ سيرتك الذاتية الاحترافية خلال دقائق مع معاينة مباشرة وتصدير PDF بجودة عالية. دعم كامل للغة العربية والإنجليزية. اختر من بين 7 خطوط عربية احترافية.",
  keywords: ["CV", "Resume", "سيرة ذاتية", "منشئ السيرة الذاتية", "PDF", "احترافي", "خطوط عربية"],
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
      <head>
        {/* Preconnect to Google Fonts for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-background text-foreground" style={{ fontFamily: "'Cairo', 'Tajawal', 'Noto Sans Arabic', sans-serif" }}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
