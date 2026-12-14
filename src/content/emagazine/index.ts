import { vhxhHtml } from "./vhxh";

/** Markup eMagazine theo slug bài viết — chỉ dùng phía server để không làm nặng bundle client. */
const emagazines: Record<string, string> = {
  "van-hoa-rieng-tu-ca-nhan-viet-nam": vhxhHtml,
};

export function getEmagazineHtml(slug: string) {
  return emagazines[slug];
}
