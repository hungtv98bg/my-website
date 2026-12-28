#!/usr/bin/env node
/**
 * Sinh tài nguyên cho Kho tri thức từ các GIF trong public/images/software.
 *
 * Với mỗi GIF (bỏ qua bản trùng tuyệt đối theo MD5) tạo ra:
 *   public/knowledge/thumbs/<key>.webp   ảnh xem trước 560px (khung hình cuối — sơ đồ đã hiện đủ)
 *   public/knowledge/posters/<key>.webp  ảnh tĩnh độ phân giải cao (tối đa 1600px) để đọc chi tiết
 *   public/knowledge/video/<key>.mp4     bản động H.264, nhẹ hơn GIF gốc rất nhiều
 * và ghi metadata vào src/content/knowledge/assets.generated.json.
 *
 * <key> = tên tệp đã chuẩn hóa NFKC (chữ in đậm Unicode → ASCII) rồi slugify.
 * Yêu cầu: ffmpeg trong PATH. Chạy: node scripts/build-knowledge-assets.mjs [--force]
 */
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "public/images/software");
const outDir = path.join(root, "public/knowledge");
const manifestPath = path.join(root, "src/content/knowledge/assets.generated.json");
const force = process.argv.includes("--force");

export function assetKey(fileName) {
  return path
    .parse(fileName)
    .name.normalize("NFKC")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

for (const sub of ["thumbs", "posters", "video"]) fs.mkdirSync(path.join(outDir, sub), { recursive: true });
const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
const manifest = {};
const seen = new Map();
const files = fs.readdirSync(sourceDir).filter((f) => f.toLowerCase().endsWith(".gif")).sort();

for (const file of files) {
  const source = path.join(sourceDir, file);
  const buffer = fs.readFileSync(source);
  const md5 = crypto.createHash("md5").update(buffer).digest("hex");
  const key = assetKey(file);
  if (seen.has(md5)) {
    console.log(`= trùng  ${file} → ${seen.get(md5)}`);
    continue;
  }
  seen.set(md5, key);

  const thumb = path.join(outDir, "thumbs", `${key}.webp`);
  const poster = path.join(outDir, "posters", `${key}.webp`);
  const video = path.join(outDir, "video", `${key}.mp4`);
  const cached = previous[key];
  if (!force && cached?.md5 === md5 && [thumb, poster, video].every((p) => fs.existsSync(p))) {
    manifest[key] = cached;
    console.log(`· giữ    ${key}`);
    continue;
  }

  const meta = await sharp(buffer, { animated: true, limitInputPixels: false }).metadata();
  const frames = meta.pages ?? 1;
  const width = meta.width;
  const height = meta.pageHeight ?? meta.height;
  const durationMs = (meta.delay ?? []).reduce((sum, d) => sum + d, 0);
  const lastFrame = () => sharp(buffer, { page: frames - 1, limitInputPixels: false });

  await lastFrame().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(thumb);
  await lastFrame().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(poster);
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error", "-i", source,
    "-vf", "scale='trunc(min(1080,iw)/2)*2':-2:flags=lanczos",
    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", "-an", video,
  ]);

  manifest[key] = {
    file,
    md5,
    width,
    height,
    frames,
    durationMs,
    gifBytes: buffer.length,
    videoBytes: fs.statSync(video).size,
    posterBytes: fs.statSync(poster).size,
  };
  console.log(`+ tạo    ${key}  ${(buffer.length / 1e6).toFixed(1)}MB → ${(manifest[key].videoBytes / 1e6).toFixed(2)}MB`);
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
const gif = Object.values(manifest).reduce((s, m) => s + m.gifBytes, 0);
const mp4 = Object.values(manifest).reduce((s, m) => s + m.videoBytes, 0);
console.log(`\n${Object.keys(manifest).length} tài nguyên · GIF ${(gif / 1e6).toFixed(0)}MB → MP4 ${(mp4 / 1e6).toFixed(1)}MB`);
