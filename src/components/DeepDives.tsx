const skills = [
  { icon: "PHP", title: "PHP & PHP thuần", description: "Phát triển website và API theo yêu cầu nghiệp vụ." },
  { icon: "YII", title: "Yii2 Framework", description: "Hệ thống quản trị, thống kê và dữ liệu không gian địa lý." },
  { icon: "L", title: "Laravel", description: "Xây dựng hệ thống quản lý nhân sự doanh nghiệp." },
  { icon: "CI", title: "CodeIgniter", description: "Phần mềm quản lý spa, đơn hàng, thanh toán và doanh thu." },
  { icon: "API", title: "REST API", description: "Thiết kế API phục vụ ứng dụng marketing và tích hợp hệ thống." },
  { icon: "F", title: "Flutter", description: "Ứng dụng đo lưu lượng nước và call center chăm sóc khách hàng." },
  { icon: "R", title: "Ruby", description: "Bảo trì hệ thống quản lý điện nước cho thị trường Nhật Bản." },
  { icon: "PAY", title: "Thanh toán trực tuyến", description: "Tích hợp Mastercard và Visa cho hệ thống thương mại." },
  { icon: "DB", title: "MySQL & PostgreSQL", description: "Thiết kế dữ liệu, tối ưu truy vấn và xử lý Spatial Data." },
  { icon: "GIS", title: "GIS & Map APIs", description: "Quản lý và trực quan hóa đối tượng không gian địa lý." },
  { icon: "WEB", title: "HTML, CSS & JavaScript", description: "Xây dựng và tùy chỉnh giao diện cho các hệ thống web." },
  { icon: "MOMO", title: "Cổng thanh toán", description: "Tích hợp Visa, Mastercard và ví điện tử MOMO." },
];

export function DeepDives() {
  return (
    <section className="content-section deep-dives" id="ky-nang">
      <div className="section-heading">
        <h2><span aria-hidden>🧩</span>Kỹ năng chuyên môn</h2>
        <p>Công nghệ và lĩnh vực đã được áp dụng trong các dự án thực tế.</p>
      </div>
      <div className="card-grid skill-grid">
        {skills.map((skill) => (
          <article className="highlight-card skill-card" key={skill.title}>
            <span className="skill-icon" aria-hidden>{skill.icon}</span>
            <div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
