const projects = [
  {
    title: "Nền tảng quản lý & trực quan hóa dữ liệu GIS",
    company: "Trung tâm Ứng dụng Hệ thống Thông tin Địa lý TP.HCM",
    team: "4 thành viên",
    summary: "Nền tảng quản lý, thống kê và trực quan hóa bản đồ cho các đối tượng không gian địa lý.",
    tech: ["Yii2", "PostgreSQL", "Spatial Data", "GIS/Map APIs", "Flutter"],
  },
  {
    title: "Phần mềm quản lý Spa & Thẩm mỹ viện",
    company: "MySpa",
    team: "5 thành viên",
    summary: "Hệ thống toàn diện gồm đặt lịch, đơn hàng, thanh toán và bảng điều khiển doanh thu.",
    tech: ["CodeIgniter", "MySQL", "RESTful API", "Visa", "Mastercard", "MOMO"],
  },
  {
    title: "Website nền tảng Marketing",
    company: "CPM Việt Nam",
    team: "4 thành viên",
    summary: "Quản lý chiến dịch, khách hàng và nội dung với khả năng tùy chỉnh theo nhu cầu doanh nghiệp.",
    tech: ["Pure PHP", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Ứng dụng tổng đài chăm sóc khách hàng",
    company: "CPM Việt Nam",
    team: "Phát triển độc lập",
    summary: "Ứng dụng di động hỗ trợ hoạt động call center, tích hợp backend và tối ưu trải nghiệm sử dụng.",
    tech: ["Flutter", "RESTful API", "UI/UX"],
  },
  {
    title: "Hệ thống quản lý tiện ích điện & nước",
    company: "Miagi HCMC • Thị trường Nhật Bản",
    team: "3 thành viên",
    summary: "Giám sát sử dụng điện nước, hỗ trợ vận hành, báo cáo và quy trình bảo trì.",
    tech: ["Yii2", "Ruby", "MySQL", "JavaScript"],
  },
  {
    title: "Hệ thống quản lý nhân sự",
    company: "Miagi HCMC",
    team: "2 thành viên",
    summary: "Quản lý nhân viên, chấm công và các quy trình hành chính nội bộ.",
    tech: ["Laravel", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Ứng dụng đo lưu lượng nước",
    company: "Miagi HCMC",
    team: "Phát triển độc lập",
    summary: "Đo lường, trực quan hóa và theo dõi dữ liệu lưu lượng nước theo thời gian thực.",
    tech: ["Flutter", "RESTful API", "Data Visualization"],
  },
];

export function CareerProjects() {
  return (
    <section className="content-section" id="du-an">
      <div className="section-heading">
        <h2><span aria-hidden>🚀</span>Dự án tiêu biểu</h2>
        <p>Các sản phẩm thực tế và vai trò nổi bật trong quá trình làm việc.</p>
      </div>
      <div className="career-project-grid">
        {projects.map((project, index) => (
          <article className="career-project-card" key={project.title}>
            <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
            <p className="project-company">{project.company}</p>
            <h3>{project.title}</h3>
            <span className="project-team">👥 {project.team}</span>
            <p>{project.summary}</p>
            <div className="tech-list">
              {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
