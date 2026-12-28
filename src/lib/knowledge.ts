import generatedAssets from "@/content/knowledge/assets.generated.json";
import { knowledgeCategories, knowledgeItems, type KnowledgeCategory, type KnowledgeItemSource } from "@/content/knowledge/knowledge-base";

interface GeneratedAsset {
  file: string;
  width: number;
  height: number;
  frames: number;
  durationMs: number;
  gifBytes: number;
  videoBytes: number;
}

export interface KnowledgeMedia {
  key: string;
  label: string;
  width: number;
  height: number;
  thumb: string;
  poster: string;
  video: string;
  gif: string;
  durationSec: number;
  gifMB: number;
  videoMB: number;
}

export interface KnowledgeEntry extends Omit<KnowledgeItemSource, "assets"> {
  media: KnowledgeMedia[];
}

export interface KnowledgeCategoryWithCount extends KnowledgeCategory {
  count: number;
}

const assets = generatedAssets as Record<string, GeneratedAsset>;
const toMB = (bytes: number) => Math.round((bytes / 1e6) * 10) / 10;

function toMedia({ key, label }: { key: string; label?: string }, index: number): KnowledgeMedia {
  const asset = assets[key];
  if (!asset) throw new Error(`Thiếu tài nguyên "${key}" — hãy chạy: node scripts/build-knowledge-assets.mjs`);
  return {
    key,
    label: label ?? `Bản ${index + 1}`,
    width: asset.width,
    height: asset.height,
    thumb: `/knowledge/thumbs/${key}.webp`,
    poster: `/knowledge/posters/${key}.webp`,
    video: `/knowledge/video/${key}.mp4`,
    gif: `/images/software/${encodeURIComponent(asset.file)}`,
    durationSec: Math.max(1, Math.round(asset.durationMs / 1000)),
    gifMB: toMB(asset.gifBytes),
    videoMB: toMB(asset.videoBytes),
  };
}

/** Ghép nội dung biên tập với metadata tài nguyên đã sinh — chỉ chạy phía server. */
export function getKnowledgeBase() {
  const entries: KnowledgeEntry[] = knowledgeItems.map(({ assets: itemAssets, ...item }) => ({
    ...item,
    media: itemAssets.map(toMedia),
  }));
  const categories: KnowledgeCategoryWithCount[] = knowledgeCategories.map((category) => ({
    ...category,
    count: entries.filter((entry) => entry.category === category.id).length,
  }));
  const mediaCount = entries.reduce((sum, entry) => sum + entry.media.length, 0);
  return { entries, categories, mediaCount };
}
