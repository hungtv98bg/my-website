"use client";

import { BookOpenText, Search, SearchX, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { KnowledgeLevel } from "@/content/knowledge/knowledge-base";
import type { KnowledgeCategoryWithCount, KnowledgeEntry } from "@/lib/knowledge";
import { KnowledgeCard } from "./KnowledgeCard";
import { KnowledgeViewer } from "./KnowledgeViewer";
import "./knowledge.css";

interface Props {
  entries: KnowledgeEntry[];
  categories: KnowledgeCategoryWithCount[];
  mediaCount: number;
}

type LevelFilter = "all" | KnowledgeLevel;
const levels: LevelFilter[] = ["all", "Cơ bản", "Trung cấp", "Nâng cao"];

/** Bỏ dấu tiếng Việt để tìm "bao mat" vẫn ra "Bảo mật". */
const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

export function KnowledgeExplorer({ entries, categories, mediaCount }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState<LevelFilter>("all");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const categoryTitle = useMemo(() => new Map(categories.map((c) => [c.id, `${c.icon} ${c.title}`])), [categories]);
  const searchIndex = useMemo(
    () => new Map(entries.map((e) => [e.slug, normalize([e.title, e.summary, e.author, categoryTitle.get(e.category), ...e.keyPoints, ...e.tags].join(" "))])),
    [entries, categoryTitle],
  );

  // Đọc trạng thái ban đầu từ URL (?q=&c=&level=&item=) để liên kết chia sẻ mở đúng chỗ.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = {
      q: params.get("q") ?? "",
      c: params.get("c") ?? "all",
      level: (params.get("level") as LevelFilter | null) ?? "all",
      item: params.get("item"),
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đồng bộ một lần từ URL sau khi hydrate
    setQuery(fromUrl.q);
    setCategory(categories.some((c) => c.id === fromUrl.c) ? fromUrl.c : "all");
    setLevel(levels.includes(fromUrl.level) ? fromUrl.level : "all");
    if (fromUrl.item && entries.some((e) => e.slug === fromUrl.item)) setActiveSlug(fromUrl.item);
  }, [categories, entries]);

  // Ghi trạng thái lên URL (không tạo lịch sử mới).
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "all") params.set("c", category);
    if (level !== "all") params.set("level", level);
    if (activeSlug) params.set("item", activeSlug);
    const search = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  }, [query, category, level, activeSlug]);

  const filtered = useMemo(() => {
    const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return entries.filter(
      (e) =>
        (category === "all" || e.category === category) &&
        (level === "all" || e.level === level) &&
        terms.every((term) => searchIndex.get(e.slug)?.includes(term)),
    );
  }, [entries, category, level, query, searchIndex]);

  const isBrowsing = category === "all" && level === "all" && !query.trim();
  const activeIndex = activeSlug ? filtered.findIndex((e) => e.slug === activeSlug) : -1;
  const navigationList = activeIndex >= 0 ? filtered : entries;
  const activePosition = activeSlug ? navigationList.findIndex((e) => e.slug === activeSlug) : -1;
  const activeEntry = activePosition >= 0 ? navigationList[activePosition] : null;

  const navigate = useCallback(
    (direction: -1 | 1) => {
      if (activePosition < 0) return;
      const next = navigationList[(activePosition + direction + navigationList.length) % navigationList.length];
      setActiveSlug(next.slug);
    },
    [activePosition, navigationList],
  );

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setLevel("all");
  }

  function chooseCategory(id: string) {
    setCategory(id);
    document.getElementById("kb-library")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const renderGrid = (items: KnowledgeEntry[]) => (
    <div className="kb-grid">
      {items.map((entry) => (
        <KnowledgeCard categoryLabel={categoryTitle.get(entry.category) ?? ""} entry={entry} key={entry.slug} onOpen={setActiveSlug} />
      ))}
    </div>
  );

  return (
    <div className="kb-page">
      <header className="kb-intro">
        <span className="blog-kicker"><BookOpenText aria-hidden size={14} /> Visual knowledge base</span>
        <h1>Kho tri thức trực quan</h1>
        <p>
          Thư viện sơ đồ động về backend, kiến trúc, DevOps, dữ liệu và AI. Mỗi sơ đồ đều có tóm tắt tiếng Việt,
          các điểm chính và nguồn tác giả để tra cứu nhanh.
        </p>
        <dl className="kb-stats">
          <div><dt>Chủ đề sơ đồ</dt><dd>{entries.length}</dd></div>
          <div><dt>Nhóm kiến thức</dt><dd>{categories.length}</dd></div>
          <div><dt>Ảnh động</dt><dd>{mediaCount}</dd></div>
        </dl>
      </header>

      <section aria-labelledby="kb-topics-title" className="kb-topics">
        <div className="kb-section-head">
          <span className="eyebrow">Phân loại</span>
          <h2 id="kb-topics-title">Khám phá theo chủ đề</h2>
        </div>
        <div className="kb-topic-grid">
          {categories.map((c) => (
            <button aria-pressed={category === c.id} className="kb-topic" key={c.id} onClick={() => chooseCategory(c.id)} type="button">
              <span aria-hidden className="kb-topic-icon">{c.icon}</span>
              <span className="kb-topic-text">
                <strong>{c.title}</strong>
                <small>{c.description}</small>
              </span>
              <span className="kb-topic-count">{c.count}</span>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="kb-library-title" className="kb-library" id="kb-library">
        <div className="kb-toolbar">
          <div className="kb-toolbar-row">
            <h2 className="sr-only" id="kb-library-title">Thư viện sơ đồ</h2>
            <label className="blog-search kb-search">
              <Search aria-hidden size={18} />
              <span className="sr-only">Tìm sơ đồ</span>
              <input onChange={(e) => setQuery(e.target.value)} placeholder="Tìm: kafka, jwt, bao mat, docker…" type="search" value={query} />
              {query && <button aria-label="Xóa từ khóa" className="kb-clear" onClick={() => setQuery("")} type="button"><X aria-hidden size={16} /></button>}
            </label>
            <div className="kb-segment kb-levels" role="group" aria-label="Cấp độ">
              {levels.map((item) => (
                <button aria-pressed={level === item} key={item} onClick={() => setLevel(item)} type="button">{item === "all" ? "Mọi cấp độ" : item}</button>
              ))}
            </div>
          </div>
          <div className="category-filter kb-chips" role="group" aria-label="Lọc theo chủ đề">
            <button aria-pressed={category === "all"} className={category === "all" ? "is-active" : ""} onClick={() => setCategory("all")} type="button">Tất cả · {entries.length}</button>
            {categories.map((c) => (
              <button aria-pressed={category === c.id} className={category === c.id ? "is-active" : ""} key={c.id} onClick={() => setCategory(c.id)} type="button">
                {c.icon} {c.title} · {c.count}
              </button>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="kb-result-count">
          {isBrowsing ? `Toàn bộ ${entries.length} sơ đồ, nhóm theo chủ đề` : `Tìm thấy ${filtered.length} sơ đồ`}
          {!isBrowsing && <button onClick={resetFilters} type="button">Xóa bộ lọc</button>}
        </p>

        {isBrowsing ? (
          categories.map((c) => (
            <section aria-labelledby={`kb-cat-${c.id}`} className="kb-category" key={c.id}>
              <header className="kb-category-head">
                <span aria-hidden>{c.icon}</span>
                <div>
                  <h3 id={`kb-cat-${c.id}`}>{c.title} <small>{c.count} sơ đồ</small></h3>
                  <p>{c.description}</p>
                </div>
              </header>
              {renderGrid(entries.filter((e) => e.category === c.id))}
            </section>
          ))
        ) : filtered.length ? (
          renderGrid(filtered)
        ) : (
          <div className="blog-empty kb-empty">
            <SearchX aria-hidden size={28} />
            <h3>Chưa có sơ đồ phù hợp</h3>
            <p>Thử từ khóa khác (có thể gõ không dấu) hoặc xóa bộ lọc.</p>
            <button onClick={resetFilters} type="button">Xem tất cả sơ đồ</button>
          </div>
        )}
      </section>

      {activeEntry && (
        <KnowledgeViewer
          categoryLabel={categoryTitle.get(activeEntry.category) ?? ""}
          entry={activeEntry}
          onClose={() => setActiveSlug(null)}
          onNavigate={navigate}
          onTag={(tag) => { setActiveSlug(null); setCategory("all"); setLevel("all"); setQuery(tag); }}
          position={activePosition + 1}
          total={navigationList.length}
        />
      )}
    </div>
  );
}
