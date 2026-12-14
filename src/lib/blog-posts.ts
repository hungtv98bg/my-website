export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  /** "emagazine": bài long-form có bố cục riêng, nội dung nằm ở src/content/emagazine. */
  layout?: "article" | "emagazine";
  tags: string[];
  content: Array<{ heading?: string; paragraphs: string[]; code?: string }>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "van-hoa-rieng-tu-ca-nhan-viet-nam",
    title: "Tại sao Việt Nam có văn hóa riêng tư cá nhân rất thấp",
    excerpt: "eMagazine 6 chương về văn hóa làng xã, ranh giới cá nhân và cái giá của một xã hội coi đời tư là chuyện chung.",
    category: "Văn hóa",
    date: "2026-12-14",
    dateLabel: "14.12.2026",
    readingTime: "25 phút đọc",
    image: "/images/blog/vhxh-cover.svg",
    imageAlt: "Minh họa lũy tre làng với những đôi mắt nhìn qua kẽ lá",
    layout: "emagazine",
    tags: ["eMagazine", "Văn hóa", "Quyền riêng tư", "Xã hội"],
    content: [],
  },
  {
    slug: "thiet-ke-rest-api-de-mo-rong",
    title: "Thiết kế REST API để không phải đập đi xây lại",
    excerpt: "Checklist thực tế về resource, versioning, idempotency và error contract cho những API sống lâu hơn dự kiến.",
    category: "Backend",
    date: "2026-07-18",
    dateLabel: "18.07.2026",
    readingTime: "8 phút đọc",
    image: "/images/blog/rest-api-cover.png",
    imageAlt: "Cửa sổ terminal đại diện cho bài viết REST API",
    featured: true,
    tags: ["REST API", "Architecture", "PHP"],
    content: [
      {
        paragraphs: [
          "API tốt không bắt đầu từ framework. Nó bắt đầu từ một mô hình tài nguyên rõ ràng và một hợp đồng đủ ổn định để client và server có thể phát triển độc lập.",
          "Trong dự án thực tế, phần tốn kém nhất hiếm khi là endpoint đầu tiên. Chi phí xuất hiện khi dữ liệu và nghiệp vụ thay đổi nhưng hợp đồng cũ vẫn phải hoạt động.",
        ],
      },
      {
        heading: "Thiết kế resource trước khi đặt route",
        paragraphs: [
          "Hãy mô tả danh từ của hệ thống, quan hệ và trạng thái hợp lệ trước. Route nên phản ánh mô hình đó thay vì tên controller hoặc thao tác trên giao diện.",
          "Một endpoint dễ đoán giúp tài liệu ngắn hơn, log dễ đọc hơn và giảm số trường hợp đặc biệt đội phát triển phải ghi nhớ.",
        ],
        code: "GET    /v1/projects/{projectId}/members\nPOST   /v1/projects/{projectId}/members\nDELETE /v1/projects/{projectId}/members/{memberId}",
      },
      {
        heading: "Ổn định response và lỗi",
        paragraphs: [
          "Error contract nên tách mã lỗi dành cho máy, thông điệp dành cho người và context phục vụ debug thành ba trường riêng biệt.",
          "Versioning không cứu được một hợp đồng thiếu kỷ luật. Trước khi tạo v2, hãy ưu tiên thay đổi tương thích ngược và đo lường client phụ thuộc vào hành vi cũ.",
        ],
      },
    ],
  },
  {
    slug: "yii2-laravel-kien-truc-service",
    title: "Service layer trong Yii2 và Laravel: dùng vừa đủ",
    excerpt: "Khi nào controller đang làm quá nhiều, khi nào service chỉ là một lớp trung gian không mang lại giá trị?",
    category: "PHP",
    date: "2026-07-10",
    dateLabel: "10.07.2026",
    readingTime: "6 phút đọc",
    image: "/images/blog/php-service-cover.png",
    imageAlt: "Hình khối kỹ thuật đại diện cho kiến trúc service",
    tags: ["Yii2", "Laravel", "Clean Code"],
    content: [
      { paragraphs: ["Service layer hữu ích khi nó đóng gói một use case có ý nghĩa nghiệp vụ. Nó kém hữu ích khi chỉ đổi tên một lời gọi model và khiến luồng xử lý khó theo dõi hơn.", "Điểm tách hợp lý thường xuất hiện tại ranh giới transaction, tích hợp hệ thống ngoài hoặc quy trình phối hợp nhiều aggregate."] },
      { heading: "Một tiêu chí đơn giản", paragraphs: ["Nếu logic được mô tả bằng một hành động nghiệp vụ rõ ràng và được gọi từ nhiều entry point, service thường là lựa chọn tốt. Nếu chỉ là truy vấn hiển thị của một màn hình, query object có thể chính xác hơn."] },
    ],
  },
  {
    slug: "postgis-truy-van-khong-gian",
    title: "PostGIS: 5 truy vấn không gian dùng nhiều trong dự án GIS",
    excerpt: "Từ kiểm tra giao nhau đến tính khoảng cách và tối ưu spatial index bằng những ví dụ dễ áp dụng.",
    category: "GIS",
    date: "2026-06-28",
    dateLabel: "28.06.2026",
    readingTime: "10 phút đọc",
    image: "/images/blog/postgis-cover.png",
    imageAlt: "Mạng lưới nút đại diện cho dữ liệu không gian",
    tags: ["PostGIS", "PostgreSQL", "GIS"],
    content: [
      { paragraphs: ["Dữ liệu không gian chỉ thực sự hữu ích khi hệ tọa độ, kiểu geometry và index được lựa chọn đúng. Một truy vấn đúng cú pháp vẫn có thể cho kết quả sai hoặc rất chậm nếu bỏ qua ba yếu tố này."], code: "SELECT id, name\nFROM land_plots\nWHERE ST_Intersects(\n  geom,\n  ST_SetSRID(ST_GeomFromGeoJSON($1), 4326)\n);" },
      { heading: "Luôn kiểm tra execution plan", paragraphs: ["GiST index là điểm khởi đầu, không phải bảo đảm hiệu năng. Dùng EXPLAIN ANALYZE để xác nhận planner tận dụng bounding-box index trước phép tính hình học chi tiết."] },
    ],
  },
  {
    slug: "flutter-offline-first",
    title: "Offline-first cho ứng dụng Flutter ngoài hiện trường",
    excerpt: "Thiết kế hàng đợi đồng bộ, xử lý xung đột và trạng thái đáng tin cậy khi mạng chập chờn.",
    category: "Mobile",
    date: "2026-06-15",
    dateLabel: "15.06.2026",
    readingTime: "7 phút đọc",
    image: "/images/blog/flutter-offline-cover.png",
    imageAlt: "Biểu tượng lưu trữ đại diện cho offline-first",
    tags: ["Flutter", "Sync", "Mobile"],
    content: [
      { paragraphs: ["Offline-first không đơn giản là lưu cache. Ứng dụng cần coi dữ liệu cục bộ là nguồn phản hồi tức thời và ghi lại đủ ngữ cảnh để đồng bộ an toàn khi kết nối quay lại.", "Mỗi thao tác nên có định danh, thời điểm, phiên bản dữ liệu nền và trạng thái đồng bộ."] },
      { heading: "Xung đột là một phần của thiết kế", paragraphs: ["Đừng để chiến lược xử lý xung đột đến cuối dự án. Với dữ liệu nhạy cảm, ưu tiên phát hiện và yêu cầu người dùng quyết định; với ghi chú độc lập, merge theo field có thể tốt hơn."] },
    ],
  },
  {
    slug: "debug-production-co-he-thong",
    title: "Debug production mà không biến log thành bãi dữ liệu",
    excerpt: "Correlation ID, structured logging và cách thu thập đúng tín hiệu để rút ngắn thời gian điều tra sự cố.",
    category: "DevOps",
    date: "2026-06-02",
    dateLabel: "02.06.2026",
    readingTime: "5 phút đọc",
    image: "/images/blog/observability-cover.png",
    imageAlt: "Màn hình mã nguồn đại diện cho debug production",
    tags: ["Logging", "Observability", "DevOps"],
    content: [
      { paragraphs: ["Log hữu ích trả lời được ai, điều gì, ở đâu và trong request nào. Log nhiều nhưng thiếu cấu trúc chỉ làm tăng chi phí tìm kiếm.", "Hãy truyền correlation ID xuyên suốt HTTP request, queue job và các lời gọi dịch vụ."] },
      { heading: "Ghi ngữ cảnh, không ghi bí mật", paragraphs: ["Dùng field có tên ổn định cho user ID, operation và duration. Tuyệt đối không ghi token, mật khẩu hoặc payload nhạy cảm."] },
    ],
  },
  {
    slug: "review-code-cho-team-nho",
    title: "Code review hiệu quả cho team phát triển nhỏ",
    excerpt: "Một quy trình nhẹ, rõ ưu tiên và tránh biến pull request thành nơi tranh luận sở thích cá nhân.",
    category: "Career",
    date: "2026-05-22",
    dateLabel: "22.05.2026",
    readingTime: "4 phút đọc",
    image: "/images/blog/code-review-cover.png",
    imageAlt: "Biểu tượng công nghệ đại diện cho cộng tác code",
    tags: ["Teamwork", "Code Review", "Career"],
    content: [
      { paragraphs: ["Code review có giá trị khi giảm rủi ro và lan tỏa hiểu biết. Nó mất giá trị khi mọi nhận xét đều có cùng mức độ khẩn cấp hoặc reviewer cố viết lại giải pháp theo sở thích.", "Phân biệt rõ blocker, suggestion và câu hỏi để tác giả biết cần sửa gì trước."] },
      { heading: "Giữ pull request nhỏ", paragraphs: ["Một thay đổi nhỏ dễ hiểu, dễ test và dễ rollback. Nếu PR cần một buổi họp để giải thích, đó thường là dấu hiệu nên tách scope."] },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
