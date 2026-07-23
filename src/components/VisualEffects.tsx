"use client";

import { useEffect, useState } from "react";

export function VisualEffects() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      ".hero, .content-section, .site-footer",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px" },
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal-section");
      element.style.setProperty("--reveal-delay", `${Math.min(index * 45, 180)}ms`);
      observer.observe(element);
    });

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
      setShowTop(window.scrollY > 700);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden>
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="ambient-orb ambient-orb-one" aria-hidden />
      <div className="ambient-orb ambient-orb-two" aria-hidden />
      <button
        aria-label="Quay lại đầu trang"
        className={`back-to-top${showTop ? " is-shown" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        type="button"
      >
        ↑
      </button>
    </>
  );
}

