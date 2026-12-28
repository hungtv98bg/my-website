"use client";

import { ChevronLeft, ChevronRight, Download, ExternalLink, Image as ImageIcon, Link2, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KnowledgeEntry } from "@/lib/knowledge";

interface Props {
  entry: KnowledgeEntry;
  categoryLabel: string;
  position: number;
  total: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  onTag: (tag: string) => void;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function KnowledgeViewer({ entry, categoryLabel, position, total, onClose, onNavigate, onTag }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [variantState, setVariantState] = useState({ slug: entry.slug, index: 0 });
  const variant = variantState.slug === entry.slug ? variantState.index : 0;
  const setVariant = (index: number) => setVariantState({ slug: entry.slug, index });
  const [mode, setMode] = useState<"video" | "image">(() => (prefersReducedMotion() ? "image" : "video"));
  const [playing, setPlaying] = useState(true);
  const [copied, setCopied] = useState(false);
  const media = entry.media[Math.min(variant, entry.media.length - 1)];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.classList.add("kb-lock");
    return () => document.documentElement.classList.remove("kb-lock");
  }, []);

  // Chuyển sang mục khác: cuộn hai khung về đầu.
  useEffect(() => {
    dialogRef.current?.querySelectorAll(".kb-viewer-stage, .kb-viewer-info").forEach((el) => el.scrollTo({ top: 0 }));
  }, [entry.slug]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea")) return;
      if (event.key === "ArrowLeft") onNavigate(-1);
      if (event.key === "ArrowRight") onNavigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNavigate]);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }

  async function copyLink() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("item", entry.slug);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Sao chép liên kết:", url.toString());
    }
  }

  return (
    <dialog
      aria-labelledby="kb-viewer-title"
      className="kb-viewer"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
      ref={dialogRef}
    >
      <div className="kb-viewer-shell">
        <div className="kb-viewer-stage">
          <div className="kb-viewer-toolbar">
            <div className="kb-segment" role="group" aria-label="Chế độ hiển thị">
              <button aria-pressed={mode === "video"} onClick={() => setMode("video")} type="button"><Play aria-hidden size={14} /> Ảnh động</button>
              <button aria-pressed={mode === "image"} onClick={() => setMode("image")} type="button"><ImageIcon aria-hidden size={14} /> Ảnh tĩnh</button>
            </div>
            {mode === "video" && (
              <button className="kb-icon-btn" aria-label={playing ? "Tạm dừng" : "Phát"} onClick={togglePlay} type="button">
                {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
              </button>
            )}
          </div>
          <figure className="kb-viewer-figure">
            {mode === "video" ? (
              <video
                aria-label={`Ảnh động: ${entry.title}`}
                autoPlay={!prefersReducedMotion()}
                height={media.height}
                key={media.video}
                loop
                muted
                onPause={() => setPlaying(false)}
                onPlay={() => setPlaying(true)}
                playsInline
                poster={media.poster}
                ref={videoRef}
                src={media.video}
                width={media.width}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh độ phân giải cao, đã tối ưu sẵn
              <img alt={`Sơ đồ đầy đủ: ${entry.title}. ${entry.summary}`} height={media.height} key={media.poster} src={media.poster} width={media.width} />
            )}
            <figcaption className="sr-only">{entry.summary}</figcaption>
          </figure>
        </div>

        <aside className="kb-viewer-info">
          <div className="kb-viewer-top">
            <span className="kb-viewer-count">{position} / {total}</span>
            <div>
              <button className="kb-icon-btn" aria-label="Sơ đồ trước" onClick={() => onNavigate(-1)} type="button"><ChevronLeft aria-hidden size={18} /></button>
              <button className="kb-icon-btn" aria-label="Sơ đồ tiếp theo" onClick={() => onNavigate(1)} type="button"><ChevronRight aria-hidden size={18} /></button>
              <button className="kb-icon-btn" aria-label="Đóng" onClick={onClose} type="button"><X aria-hidden size={18} /></button>
            </div>
          </div>

          <div className="kb-viewer-badges"><span>{categoryLabel}</span><span>{entry.level}</span></div>
          <h2 id="kb-viewer-title">{entry.title}</h2>
          <p className="kb-viewer-summary">{entry.summary}</p>

          {entry.media.length > 1 && (
            <div className="kb-segment kb-variant-switch" role="group" aria-label="Phiên bản">
              {entry.media.map((item, index) => (
                <button aria-pressed={index === variant} key={item.key} onClick={() => setVariant(index)} type="button">{item.label}</button>
              ))}
            </div>
          )}

          <section aria-labelledby="kb-points-title" className="kb-points">
            <h3 id="kb-points-title">Điểm chính</h3>
            <ol>{entry.keyPoints.map((point) => <li key={point}>{point}</li>)}</ol>
          </section>

          {entry.note && <p className="kb-note">{entry.note}</p>}

          <div className="kb-viewer-tags">
            {entry.tags.map((tag) => <button key={tag} onClick={() => onTag(tag)} type="button">#{tag}</button>)}
          </div>

          <dl className="kb-meta">
            <div><dt>Nguồn</dt><dd>{entry.author}</dd></div>
            <div><dt>Kích thước</dt><dd>{media.width} × {media.height}px · {media.durationSec}s</dd></div>
            <div><dt>Dung lượng</dt><dd>GIF {media.gifMB} MB → MP4 {media.videoMB} MB</dd></div>
          </dl>

          <div className="kb-actions">
            <a href={media.poster} rel="noreferrer" target="_blank"><ExternalLink aria-hidden size={15} /> Ảnh độ phân giải cao</a>
            <a download href={media.gif}><Download aria-hidden size={15} /> GIF gốc</a>
            <button onClick={copyLink} type="button"><Link2 aria-hidden size={15} /> {copied ? "Đã sao chép!" : "Sao chép liên kết"}</button>
          </div>
          <p className="kb-shortcut">Mẹo: dùng phím ← → để chuyển sơ đồ, Esc để đóng.</p>
        </aside>
      </div>
    </dialog>
  );
}
