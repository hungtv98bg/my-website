import Image from "next/image";

export function Hero() {
  return (
    <section className="hero" id="gioi-thieu">
      <div className="hero-copy">
        <span className="eyebrow">Backend Engineer • Senior PHP Developer • TP. Hồ Chí Minh</span>
        <h1>Xin chào, mình là Tạ Văn Hưng</h1>
        <p>
          Kỹ sư Backend với hơn 7 năm kinh nghiệm phát triển hệ thống quản trị,
          nền tảng marketing, phần mềm quản lý spa và ứng dụng bản đồ thông tin địa lý.
        </p>
        <p>
          Mục tiêu của mình là tích lũy thêm kinh nghiệm, nâng cao khả năng xử lý
          công việc chính xác, hiệu quả và hướng đến vị trí Product Manager trong tương lai.
        </p>
        <div className="large-links">
          <a href="#kinh-nghiem">Xem kinh nghiệm</a>
          <a href="mailto:tahung98svtybg@gmail.com">Liên hệ với mình</a>
        </div>
      </div>
      <div className="hero-image-wrap profile-image-wrap">
        <Image
          alt="Logo và ảnh đại diện Tạ Văn Hưng"
          className="hero-image profile-image"
          height={600}
          priority
          sizes="(min-width: 800px) 280px, 150px"
          src="/images/logo.png"
          width={600}
        />
      </div>
    </section>
  );
}
