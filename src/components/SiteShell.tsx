import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeControls } from "./ThemeControls";
import { VisualEffects } from "./VisualEffects";

const navItems = [
  ["👤", "Giới thiệu", "/#gioi-thieu"],
  ["💼", "Kinh nghiệm", "/#kinh-nghiem"],
  ["🚀", "Dự án", "/#du-an"],
  ["🧩", "Kỹ năng", "/#ky-nang"],
  ["🎓", "Học vấn", "/#hoc-van"],
  ["✍️", "Blog", "/blog"],
  ["📚", "Kho tri thức", "/tri-thuc"],
  ["✉️", "Liên hệ", "/#lien-he"],
] as const;

function Brand() {
  return (
    <Link className="brand" href="/#gioi-thieu">
      <span className="brand-logo">
        <Image alt="" height={36} src="/images/logo.png" width={36} />
      </span>
      <span>Tạ Văn Hưng</span>
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-layout">
      <VisualEffects />
      <header className="mobile-navbar">
        <Brand />
        <div className="mobile-navbar-actions">
          <span className="mobile-role">PHP Developer</span>
          <ThemeControls />
        </div>
      </header>

      <aside className="sidebar">
        <section className="sidebar-section sidebar-brand-row">
          <Brand />
          <ThemeControls />
        </section>
        <section className="sidebar-section">
          <span className="availability">Sẵn sàng kết nối</span>
          <h2>PHP Developer</h2>
          <p>Phát triển ứng dụng web, API, hệ thống quản trị và nền tảng GIS.</p>
        </section>
        <nav className="sidebar-section sidebar-nav" aria-label="Điều hướng chính">
          {navItems.map(([icon, label, href]) => (
            <a href={href} key={label}>
              <span aria-hidden>{icon}</span>
              {label}
            </a>
          ))}
        </nav>
        <section className="sidebar-section sidebar-links">
          <h2>Thông tin liên hệ</h2>
          <span>Nam • 25/10/1998</span>
          <a href="tel:0367832744">0367 832 744</a>
          <a href="mailto:tahung98svtybg@gmail.com">tahung98svtybg@gmail.com</a>
          <span>17A Đường Số 1, khu phố 37, Phường Hiệp Bình, TP.HCM</span>
        </section>
      </aside>

      <div className="main-wrapper">{children}</div>
    </div>
  );
}
