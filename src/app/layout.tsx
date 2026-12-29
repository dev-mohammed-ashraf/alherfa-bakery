import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مخبز الحرفة | ARTISAN BAKERY — مخبز حرفي بمذاق أصيل",
  description:
    "مخبز الحرفة يجمع بين الوصفات التقليدية والمكونات الطبيعية ليمنحك خبزاً طازجاً ومخبوزات استثنائية كل يوم في سموحة، الإسكندرية.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "256x256", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-cairo antialiased text-espresso-850 overflow-x-clip selection:bg-honey/40 selection:text-espresso-950">
        {children}
      </body>
    </html>
  );
}
