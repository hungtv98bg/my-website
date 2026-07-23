import { DeepDives } from "@/components/DeepDives";
import { CareerProjects } from "@/components/CareerProjects";
import { Hero } from "@/components/Hero";
import { PostSections } from "@/components/PostSections";
import { Projects } from "@/components/Projects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";

export default function Home() {
  return (
    <SiteShell>
      <main className="main-content">
        <Hero />
        <PostSections />
        <CareerProjects />
        <DeepDives />
        <Projects />
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
