"use client";

import { useSyncExternalStore } from "react";

const launch = Date.parse("2026-12-30T19:03:00-03:00");
function subscribe(refresh: () => void) {
  const remaining = launch - Date.now();
  if (remaining <= 0) return () => {};
  let timer: number;
  function check() {
    const delay = launch - Date.now();
    if (delay <= 0) refresh();
    else timer = window.setTimeout(check, Math.min(delay + 10, 2147483647));
  }
  check();
  return () => window.clearTimeout(timer);
}
export function usePremiere() {
  return useSyncExternalStore(subscribe, () => Date.now() < launch, () => true);
}
export function Premiere({en,className}:{en:boolean;className:string}) {
  const upcoming = usePremiere();
  return <a className={className} href="https://youtu.be/dJ-K7Fc46cQ">
    {upcoming ? (en ? "Join premiere" : "Ver estreia") : (en ? "Watch video" : "Assistir ao clipe")} ↗
  </a>;
}
export function dateLabel(en:boolean) {
  return en ? "Premiere · Dec 30, 2026 · 7:03 PM BRT" : "Estreia · 30/12/2026 · 19h03 (Brasília)";
}
