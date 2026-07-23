import { DeepDives } from "@/components/DeepDives";
import { CareerProjects } from "@/components/CareerProjects";
import { Hero } from "@/components/Hero";
import { PostSections } from "@/components/PostSections";
import { Projects } from "@/components/Projects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import Link from "next/link";

export default function Home() {
  return (
    <SiteShell>
      <main className="main-content">
        <Hero />
        <PostSections />
        <CareerProjects />
        <DeepDives />
        <Projects />
        <section className="home-blog-cta">
          <span className="eyebrow">Developer journal</span>
          <h2>Những ghi chép kỹ thuật mới nhất</h2>
          <p>Từ REST API, PHP đến PostGIS — các bài học ngắn gọn rút ra từ dự án thực tế.</p>
          <Link href="/blog">Khám phá blog <span aria-hidden>→</span></Link>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
