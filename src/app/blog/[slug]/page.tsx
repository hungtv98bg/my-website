import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { EmagazineArticle } from "@/components/emagazine/EmagazineArticle";
import { getEmagazineHtml } from "@/content/emagazine";
import { blogPosts, getBlogPost } from "@/lib/blog-posts";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  return post ? { title: `${post.title} | Tạ Văn Hưng`, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const relatedSection = <section className="related-posts"><div><span className="eyebrow">Đọc tiếp</span><h2>Có thể bạn quan tâm</h2></div><div className="related-grid">{related.map((item) => <Link href={`/blog/${item.slug}`} key={item.slug}><span>{item.category} · {item.readingTime}</span><strong>{item.title}</strong></Link>)}</div></section>;
  const emagazineHtml = post.layout === "emagazine" ? getEmagazineHtml(post.slug) : undefined;
  if (emagazineHtml) {
    return (
      <SiteShell>
        <main className="main-content main-content-wide">
          <EmagazineArticle html={emagazineHtml} slug={post.slug} />
          {relatedSection}
        </main>
        <SiteFooter />
      </SiteShell>
    );
  }
  return (
    <SiteShell>
      <main className="main-content">
        <article className="article-page">
          <Link className="article-back" href="/blog"><ArrowLeft size={17} /> Tất cả bài viết</Link>
          <header className="article-header">
            <span className="article-category">{post.category}</span><h1>{post.title}</h1><p>{post.excerpt}</p>
            <div className="article-byline"><span><CalendarDays size={16} /> {post.dateLabel}</span><span><Clock3 size={16} /> {post.readingTime}</span><span>Tạ Văn Hưng</span></div>
          </header>
          <div className="article-cover"><Image alt={post.imageAlt} fill priority sizes="(min-width: 1020px) 850px, 100vw" src={post.image} /></div>
          <div className="article-layout">
            <aside className="article-tags"><span>Chủ đề</span>{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</aside>
            <div className="article-content">
              {post.content.map((section, index) => <section key={section.heading ?? index}>{section.heading && <h2>{section.heading}</h2>}{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.code && <pre><code>{section.code}</code></pre>}</section>)}
              <div className="article-note"><strong>Bạn có một bài toán tương tự?</strong><p>Mình luôn sẵn lòng trao đổi về kiến trúc backend, GIS và cách đưa một ý tưởng vào vận hành thực tế.</p><a href="mailto:tahung98svtybg@gmail.com">Cùng thảo luận →</a></div>
            </div>
          </div>
        </article>
        {relatedSection}
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
