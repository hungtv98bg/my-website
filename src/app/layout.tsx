import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tạ Văn Hưng | Backend Engineer & Senior PHP Developer",
  description: "Portfolio của Tạ Văn Hưng – Backend Engineer với hơn 7 năm kinh nghiệm Yii2, Laravel, CodeIgniter, RESTful API, Flutter và hệ thống GIS.",
  icons: { icon: "/seo/favicon-32x32.png" },
  manifest: "/seo/manifest.webmanifest",
  openGraph: {
    title: "Tạ Văn Hưng | Backend Engineer & Senior PHP Developer",
    description: "Backend Engineer với hơn 7 năm kinh nghiệm tại TP. Hồ Chí Minh.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
