export function SiteFooter() {
  return (
    <footer className="site-footer" id="lien-he">
      <div className="footer-inner">
        <div>
          <strong className="footer-title">Hãy cùng tạo nên một sản phẩm hữu ích.</strong>
          <p>Mình luôn sẵn sàng trao đổi về cơ hội PHP Backend và các dự án phần mềm.</p>
        </div>
        <nav className="footer-buttons" aria-label="Thông tin liên hệ">
          <a className="platform-button" href="tel:0367832744">☎ 0367 832 744</a>
          <a className="platform-button" href="mailto:tahung98svtybg@gmail.com">✉ Email</a>
          <span className="platform-button">⌖ Phường Hiệp Bình, TP.HCM</span>
        </nav>
        <p>© {new Date().getFullYear()} Tạ Văn Hưng • PHP Developer</p>
      </div>
    </footer>
  );
}
