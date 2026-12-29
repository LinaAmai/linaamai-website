"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

function subscribeScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export default function BackToTop() {
  const visible = useSyncExternalStore(subscribeScroll, () => window.scrollY > 520, () => false);
  const isEnglish = usePathname().split("/")[1] === "en";

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={isEnglish ? "Back to top" : "Voltar ao topo"}
      title={isEnglish ? "Back to top" : "Voltar ao topo"}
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
