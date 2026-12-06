"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [isEnglish, setIsEnglish] = useState(false);

  useEffect(() => {
    setIsEnglish(document.documentElement.lang.startsWith("en"));
    const updateVisibility = () => setVisible(window.scrollY > 520);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={isEnglish ? "Back to top" : "Voltar ao topo"}
      title={document.documentElement.lang.startsWith("en") ? "Back to top" : "Voltar ao topo"}
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) window.scrollTo(0, 0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      style={{
        position: "fixed",
        right: "max(1.25rem, env(safe-area-inset-right))",
        bottom: "calc(1.25rem + env(safe-area-inset-bottom))",
        zIndex: 80,
        display: "grid",
        placeItems: "center",
        width: "2.9rem",
        height: "2.9rem",
        border: "1px solid rgba(255, 158, 172, .5)",
        borderRadius: "9999px",
        background: "rgba(16, 11, 16, .78)",
        color: "#fff7fa",
        boxShadow: "0 4px 18px rgba(0, 0, 0, .25)",
        backdropFilter: "blur(10px)",
        cursor: "pointer",
      }}
    >
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none">
        <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
