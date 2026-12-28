"use client";

import { ArrowUpRight, Layers, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { KnowledgeEntry } from "@/lib/knowledge";

interface Props {
  entry: KnowledgeEntry;
  categoryLabel: string;
  onOpen: (slug: string) => void;
}

const canHoverPreview = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function KnowledgeCard({ entry, categoryLabel, onOpen }: Props) {
  const [previewing, setPreviewing] = useState(false);
  const media = entry.media[0];

  return (
    <article
      className="kb-card"
      onPointerEnter={() => canHoverPreview() && setPreviewing(true)}
      onPointerLeave={() => setPreviewing(false)}
    >
      <div className="kb-card-media">
        <Image
          alt={`Sơ đồ: ${entry.title}`}
          height={Math.round((560 * media.height) / media.width)}
          loading="lazy"
          sizes="(min-width: 1360px) 22vw, (min-width: 700px) 40vw, 92vw"
          src={media.thumb}
          unoptimized
          width={560}
        />
        {previewing && <video aria-hidden autoPlay loop muted playsInline preload="none" src={media.video} />}
        <span className={`kb-level kb-level-${entry.level === "Cơ bản" ? "basic" : entry.level === "Trung cấp" ? "mid" : "adv"}`}>{entry.level}</span>
        <span className="kb-duration"><Play aria-hidden size={11} /> {media.durationSec}s</span>
        {entry.media.length > 1 && <span className="kb-variants"><Layers aria-hidden size={12} /> {entry.media.length} phiên bản</span>}
      </div>
      <div className="kb-card-body">
        <span className="kb-card-category">{categoryLabel}</span>
        <h3>
          <button className="kb-card-open" onClick={() => onOpen(entry.slug)} type="button">{entry.title}</button>
        </h3>
        <p>{entry.summary}</p>
        <ul className="kb-tags" aria-label="Thẻ">
          {entry.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="kb-card-footer">
          <span>{entry.author}</span>
          <strong>Xem chi tiết <ArrowUpRight aria-hidden size={15} /></strong>
        </div>
      </div>
    </article>
  );
}
