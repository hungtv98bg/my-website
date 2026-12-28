import type { Metadata } from "next";
import { KnowledgeExplorer } from "@/components/knowledge/KnowledgeExplorer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { getKnowledgeBase } from "@/lib/knowledge";

export const metadata: Metadata = {
  title: "Kho tri thức trực quan | Tạ Văn Hưng",
  description: "Thư viện sơ đồ động về API, kiến trúc phần mềm, DevOps, cơ sở dữ liệu, data engineering và AI, kèm tóm tắt tiếng Việt cho từng sơ đồ.",
};

export default function KnowledgePage() {
  const { entries, categories, mediaCount } = getKnowledgeBase();
  return (
    <SiteShell>
      <main className="main-content main-content-knowledge">
        <KnowledgeExplorer categories={categories} entries={entries} mediaCount={mediaCount} />
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
