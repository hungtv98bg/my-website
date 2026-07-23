const highlights = [
  {
    label: "Học vấn",
    title: "Đại học Ngoại ngữ – Tin học TP.HCM",
    period: "10/2016 — 10/2020",
    description: "Ngành Công nghệ thông tin, chuyên ngành Hệ thống thông tin quản lý.",
  },
  {
    label: "Giải thưởng",
    title: "Giải Khuyến khích FLAGUP 2019",
    period: "2019",
    description: "Cuộc thi khởi nghiệp FLAGUP do Trường Đại học Quốc tế – Đại học Quốc gia TP.HCM tổ chức.",
  },
  {
    label: "Định hướng",
    title: "Phát triển thành Product Manager",
    period: "Mục tiêu nghề nghiệp",
    description: "Tiếp tục tích lũy kinh nghiệm kỹ thuật, nâng cao năng lực quản lý sản phẩm và xử lý công việc hiệu quả.",
  },
];

export function Projects() {
  return (
    <section className="content-section" id="hoc-van">
      <div className="section-heading">
        <h2><span aria-hidden>🎓</span>Học vấn & dấu ấn</h2>
        <p>Nền tảng đào tạo, thành tích và định hướng phát triển nghề nghiệp.</p>
      </div>
      <div className="card-grid highlight-grid">
        {highlights.map((item) => (
          <article className="project-card cv-highlight-card" key={item.title}>
            <span className="card-label">{item.label}</span>
            <time>{item.period}</time>
            <h3 className="project-title">{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

