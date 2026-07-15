"use client";

import { create } from "zustand";
import type { ProductSlug } from "@/lib/products";

export type View = "home" | "product" | "analytics";

interface NavState {
  view: View;
  activeProduct: ProductSlug | null;
  sessionId: string;
  // scroll-restore flag so the app can scroll to top on view change
  goHome: () => void;
  goProduct: (slug: ProductSlug) => void;
  goAnalytics: () => void;
  setSessionId: (id: string) => void;
}

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const key = "nh_session";
    let id = localStorage.getItem(key);
    if (!id) {
      id = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `s_${Date.now().toString(36)}`;
  }
}

export const useStore = create<NavState>((set) => ({
  view: "home",
  activeProduct: null,
  sessionId: "ssr",
  goHome: () => {
    set({ view: "home", activeProduct: null });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  },
  goProduct: (slug) => {
    set({ view: "product", activeProduct: slug });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  },
  goAnalytics: () => {
    set({ view: "analytics", activeProduct: null });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  },
  setSessionId: (id) => set({ sessionId: id }),
}));

// initialise session id on the client
export function initSession() {
  if (typeof window === "undefined") return;
  const id = getOrCreateSessionId();
  useStore.getState().setSessionId(id);
}
