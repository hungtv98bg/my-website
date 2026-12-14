"use client";

import { useEffect } from "react";

const numberFormat = new Intl.NumberFormat("vi-VN");

function animateCount(element: HTMLElement, reducedMotion: boolean) {
  const target = Number(element.dataset.to ?? 0);
  const suffix = element.dataset.suf ?? "";
  if (reducedMotion) {
    element.textContent = numberFormat.format(target) + suffix;
    return;
  }
  const start = performance.now();
  const duration = 1400;
  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    element.textContent = numberFormat.format(Math.round(target * (1 - (1 - progress) ** 3))) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Gắn các tương tác (hiện dần, tabs, số liệu động, mục lục) cho bài eMagazine đã render sẵn. */
export function EmagazineEffects({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("is-enhanced");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.add("in");
          element.querySelectorAll<HTMLElement>(".cnt").forEach((count) => animateCount(count, reducedMotion));
          element.querySelectorAll<HTMLElement>(".f").forEach((bar) => {
            bar.style.width = `${bar.dataset.w ?? 0}%`;
          });
          reveal.unobserve(element);
        }
      },
      { threshold: 0.15 },
    );
    root.querySelectorAll(".rv").forEach((element) => reveal.observe(element));

    const tabs = [...root.querySelectorAll<HTMLButtonElement>(".tabs [role='tab']")];
    const showTab = (active: HTMLButtonElement) => {
      tabs.forEach((tab) => {
        const selected = tab === active;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        root.querySelector(`#${tab.dataset.p}`)?.classList.toggle("on", selected);
      });
    };
    const tabHandlers = tabs.map((tab, index) => {
      const onClick = () => showTab(tab);
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        showTab(next);
      };
      tab.addEventListener("click", onClick);
      tab.addEventListener("keydown", onKeyDown);
      return () => {
        tab.removeEventListener("click", onClick);
        tab.removeEventListener("keydown", onKeyDown);
      };
    });
    const activeTab = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
    if (activeTab) showTab(activeTab);

    const toc = root.querySelector<HTMLElement>(".toc .scroll");
    const links = [...root.querySelectorAll<HTMLAnchorElement>(".toc a")];
    const sections = links.map((link) => root.querySelector(link.getAttribute("href") ?? ""));
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = sections.indexOf(entry.target);
          links.forEach((link, i) => {
            link.classList.toggle("on", i === index);
            if (i === index) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
          const link = links[index];
          if (toc && link) {
            const linkBox = link.getBoundingClientRect();
            const tocBox = toc.getBoundingClientRect();
            toc.scrollTo({ left: toc.scrollLeft + linkBox.left - tocBox.left - tocBox.width / 2 + linkBox.width / 2, behavior: reducedMotion ? "auto" : "smooth" });
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => section && spy.observe(section));

    return () => {
      reveal.disconnect();
      spy.disconnect();
      tabHandlers.forEach((remove) => remove());
      root.classList.remove("is-enhanced");
    };
  }, [rootId]);

  return null;
}
