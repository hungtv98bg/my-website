"use client";

import { ArrowUpRight, Clock3, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog-posts";

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const categories = ["Tất cả", ...new Set(posts.map((post) => post.category))];
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const filteredPosts = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("vi");
    return posts.filter((post) =>
      (category === "Tất cả" || post.category === category) &&
      (!q || `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLocaleLowerCase("vi").includes(q))
    );
  }, [category, posts, query]);

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".blog-card");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filteredPosts]);

  function moveSpotlight(event: React.PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div className="blog-page">
      <section className="blog-intro blog-animated-intro">
        <div>
          <span className="blog-kicker"><Sparkles size={14} /> Developer journal</span>
          <h1>Ghi chép từ những hệ thống đang chạy thật.</h1>
          <p>Góc chia sẻ về backend, kiến trúc, GIS và những bài học kỹ thuật được chắt lọc từ quá trình xây dựng sản phẩm.</p>
        </div>
        <div className="blog-stat"><strong>{String(posts.length).padStart(2, "0")}</strong><span>bài viết<br />thực chiến</span></div>
      </section>

      <Link className="featured-post" href={`/blog/${featured.slug}`} onPointerMove={moveSpotlight}>
        <div className="featured-post-media">
          <Image alt={featured.imageAlt} fill priority sizes="(min-width: 1020px) 45vw, 100vw" src={featured.image} />
          <span>Bài viết nổi bật</span>
        </div>
        <div className="featured-post-copy">
          <div className="post-meta"><span>{featured.category}</span><time dateTime={featured.date}>{featured.dateLabel}</time></div>
          <h2>{featured.title}</h2><p>{featured.excerpt}</p>
          <div className="featured-post-footer"><span><Clock3 size={15} /> {featured.readingTime}</span><strong>Đọc bài viết <ArrowUpRight size={17} /></strong></div>
        </div>
      </Link>

      <section className="blog-library">
        <div className="blog-toolbar">
          <div><span className="eyebrow">Thư viện</span><h2>Khám phá bài viết</h2></div>
          <label className="blog-search"><Search aria-hidden size={18} /><span className="sr-only">Tìm bài viết</span><input onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo chủ đề..." type="search" value={query} /></label>
        </div>
        <div className="category-filter" aria-label="Lọc theo chủ đề">
          {categories.map((item) => <button aria-pressed={category === item} className={category === item ? "is-active" : ""} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}
        </div>
        {filteredPosts.length ? (
          <div className="blog-grid">
            {filteredPosts.map((post, index) => (
              <article className="blog-card" key={post.slug} onPointerMove={moveSpotlight}>
                <Link className="blog-card-media" href={`/blog/${post.slug}`}><Image alt={post.imageAlt} fill sizes="(min-width: 1360px) 27vw, (min-width: 800px) 45vw, 100vw" src={post.image} /><span>{String(index + 1).padStart(2, "0")}</span></Link>
                <div className="blog-card-body">
                  <div className="post-meta"><span>{post.category}</span><time dateTime={post.date}>{post.dateLabel}</time></div>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p>
                  <div className="blog-card-footer"><span>{post.readingTime}</span><Link aria-label={`Đọc ${post.title}`} href={`/blog/${post.slug}`}><ArrowUpRight size={18} /></Link></div>
                </div>
              </article>
            ))}
          </div>
        ) : <div className="blog-empty"><Search size={28} /><h3>Chưa tìm thấy bài viết</h3><p>Thử một từ khóa hoặc chủ đề khác nhé.</p></div>}
      </section>
    </div>
  );
}
