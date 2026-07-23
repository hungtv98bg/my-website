import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { blogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog kỹ thuật | Tạ Văn Hưng",
  description: "Bài viết thực chiến về PHP, backend, kiến trúc phần mềm, GIS, Flutter và phát triển nghề nghiệp.",
};

export default function BlogPage() {
  return <SiteShell><main className="main-content"><BlogExplorer posts={blogPosts} /></main><SiteFooter /></SiteShell>;
}
