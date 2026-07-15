"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";

type EventType =
  | "page_view"
  | "product_view"
  | "scroll_depth"
  | "cta_click"
  | "section_enter"
  | "lead_submit"
  | "session_start"
  | "add_to_cart";

// debounce queue to batch send events and avoid spamming
const queue: { type: EventType; target?: string; value?: string; meta?: Record<string, unknown> }[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleFlush(sessionId: string) {
  if (flushTimer) return;
  flushTimer = setTimeout(async () => {
    flushTimer = null;
    if (queue.length === 0) return;
    const batch = queue.splice(0, queue.length);
    try {
      await Promise.all(
        batch.map((e) =>
          fetch("/api/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId, ...e }),
            keepalive: true,
          }).catch(() => {})
        )
      );
    } catch {
      /* ignore */
    }
  }, 1200);
}

export function track(
  sessionId: string,
  type: EventType,
  target?: string,
  value?: string,
  meta?: Record<string, unknown>
) {
  if (!sessionId || sessionId === "ssr") return;
  queue.push({ type, target, value, meta });
  scheduleFlush(sessionId);
}

/**
 * Global tracker that:
 *  - records a session_start on mount
 *  - records scroll depth milestones (25/50/75/90%)
 *  - records cta clicks (any element with [data-track="cta"])
 *  - records section enters (any element with [data-track-section])
 */
export function useTracker(viewLabel: string) {
  const sessionId = useStore((s) => s.sessionId);
  const recordedDepths = useRef<Set<number>>(new Set());
  const recordedSections = useRef<Set<string>>(new Set());

  // session start + page view
  useEffect(() => {
    if (sessionId === "ssr") return;
    track(sessionId, "session_start", viewLabel);
    track(sessionId, "page_view", viewLabel);
  }, [sessionId, viewLabel]);

  // scroll depth tracking
  useEffect(() => {
    if (sessionId === "ssr") return;
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      const pct = height > 0 ? Math.round((scrolled / height) * 100) : 0;
      [25, 50, 75, 90].forEach((m) => {
        if (pct >= m && !recordedDepths.current.has(m)) {
          recordedDepths.current.add(m);
          track(sessionId, "scroll_depth", viewLabel, String(m));
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sessionId, viewLabel]);

  // CTA click tracking (event delegation)
  useEffect(() => {
    if (sessionId === "ssr") return;
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.("[data-track='cta']") as HTMLElement | null;
      if (target) {
        const label = target.getAttribute("data-track-label") || target.textContent?.slice(0, 60) || "cta";
        track(sessionId, "cta_click", label);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [sessionId]);

  // section enter tracking via IntersectionObserver
  useEffect(() => {
    if (sessionId === "ssr") return;
    const sections = Array.from(document.querySelectorAll("[data-track-section]"));
    if (sections.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-track-section") || "section";
            if (!recordedSections.current.has(id)) {
              recordedSections.current.add(id);
              track(sessionId, "section_enter", id);
            }
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [sessionId, viewLabel]);

  return sessionId;
}
