"use client";

import { useEffect, useState } from "react";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 300);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      id="scroll-top"
      className={visible ? "is-visible" : undefined}
      aria-label="Scroll back to top"
      onClick={toTop}
    >
      <svg viewBox="0 0 26 16.043" aria-hidden="true" focusable="false">
        <path d="M13 0 26 13.021 23.02 16.043 13 6.005 2.98 16.043 0 13.021z" />
      </svg>
    </button>
  );
}
