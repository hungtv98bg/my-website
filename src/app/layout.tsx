import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const themeInitScript = `
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = savedTheme === "dark" || (savedTheme !== "light" && prefersDark) ? "dark" : "light";
    document.documentElement.classList.toggle("is-dark", theme === "dark");
    document.documentElement.classList.toggle("is-light", theme === "light");
    document.documentElement.style.colorScheme = theme;
  } catch {
    const theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.classList.add(theme === "dark" ? "is-dark" : "is-light");
    document.documentElement.style.colorScheme = theme;
  }
`;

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
    <html lang="vi" suppressHydrationWarning>
      <body>
        {children}
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </body>
    </html>
  );
}
