const experiences = [
  {
    period: "07/2023 — Hiện tại",
    company: "Trung tâm Ứng dụng Hệ thống Thông tin Địa lý TP.HCM",
    role: "Senior PHP Developer / Chuyên viên GIS • Nhóm 4 thành viên",
    details: [
      "Phát triển chức năng quản lý, thống kê và trực quan hóa bản đồ dựa trên dữ liệu GIS.",
      "Xây dựng ứng dụng Flutter trực quan hóa dữ liệu không gian.",
      "Bảo trì, tối ưu backend Yii2 với PostgreSQL và dữ liệu không gian.",
    ],
  },
  {
    period: "08/2022 — 07/2023",
    company: "Công ty Cổ phần CPM Việt Nam",
    role: "Middle PHP Backend Developer • Nhóm 4 thành viên",
    details: [
      "Phát triển nền tảng marketing hỗ trợ chiến dịch, quản lý khách hàng và tùy chỉnh nội dung bằng PHP thuần.",
      "Bảo trì, nâng cấp mô-đun và phát triển RESTful API theo yêu cầu khách hàng.",
      "Xây dựng độc lập ứng dụng tổng đài chăm sóc khách hàng bằng Flutter, tích hợp dịch vụ backend và cải thiện UI/UX.",
    ],
  },
  {
    period: "10/2020 — 07/2022",
    company: "Công ty Cổ phần MySpa",
    role: "Middle PHP Backend Developer • Nhóm 5 thành viên",
    details: [
      "Phát triển mô-đun đặt lịch, thanh toán, quản lý đơn hàng và dashboard doanh thu cho phần mềm quản lý spa, thẩm mỹ viện.",
      "Tích hợp Visa, Mastercard và MOMO qua RESTful API.",
      "Tối ưu truy vấn MySQL và hiệu suất backend CodeIgniter.",
    ],
  },
  {
    period: "10/2018 — 10/2020",
    company: "Công ty TNHH Miagi TP.HCM",
    role: "Junior PHP Backend Developer • Nhóm 2–3 thành viên",
    details: [
      "Bảo trì, tối ưu logic backend và phát triển mô-đun cho hệ thống quản lý điện nước Nhật Bản bằng Yii2, Ruby và MySQL.",
      "Thiết kế tính năng, logic backend và cấu trúc cơ sở dữ liệu cho hệ thống quản lý nhân sự bằng Laravel.",
      "Xây dựng độc lập ứng dụng Flutter đo, trực quan hóa và theo dõi lưu lượng nước thời gian thực.",
    ],
  },
];

export function PostSections() {
  return (
    <section className="content-section" id="kinh-nghiem">
      <div className="section-heading">
        <h2><span aria-hidden>💼</span>Kinh nghiệm làm việc</h2>
        <p>Hành trình phát triển phần mềm từ năm 2018 đến nay.</p>
      </div>
      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.company}>
            <div className="experience-marker" />
            <time>{experience.period}</time>
            <h3>{experience.company}</h3>
            <strong>{experience.role}</strong>
            <ul>
              {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
