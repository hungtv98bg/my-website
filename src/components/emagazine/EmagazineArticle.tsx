import { ArrowLeft } from "lucide-react";
import { Be_Vietnam_Pro, Literata } from "next/font/google";
import Link from "next/link";
import { EmagazineEffects } from "./EmagazineEffects";
import "./emagazine.css";

const headingFont = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-mz-heading",
  display: "swap",
});

const bodyFont = Literata({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-mz-body",
  display: "swap",
});

export function EmagazineArticle({ slug, html }: { slug: string; html: string }) {
  const rootId = `mz-${slug}`;
  return (
    <div className="mz-page">
      <Link className="article-back" href="/blog"><ArrowLeft size={17} /> Tất cả bài viết</Link>
      <article
        className={`mz ${headingFont.variable} ${bodyFont.variable}`}
        dangerouslySetInnerHTML={{ __html: html }}
        id={rootId}
      />
      <EmagazineEffects rootId={rootId} />
    </div>
  );
}
