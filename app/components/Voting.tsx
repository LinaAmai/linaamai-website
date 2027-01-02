"use client";

import { useSyncExternalStore } from "react";

const end = Date.parse("2027-01-06T05:00:00-03:00");
function subscribe(update: () => void) {
  const remaining = end - Date.now();
  if (remaining <= 0) return () => {};
  const timer = window.setTimeout(update, remaining + 1);
  return () => window.clearTimeout(timer);
}
export function useVoting() {
  return useSyncExternalStore(subscribe, () => Date.now() < end, () => false);
}
export function VoteLabel({en}:{en:boolean}) {
  return useVoting() ? (en ? "How to vote" : "Como votar") : (en ? "View catalogue" : "Ver catálogo");
}
