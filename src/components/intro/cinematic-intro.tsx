"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";

const STORAGE_KEY = "hithaishi-intro-v1";

const LINES = [
  "[NextIn] Initializing neural stack…",
  "[ OK ] Cryptographic modules online",
  "[ OK ] Threat surface mapped",
  "[ OK ] Portfolio uplink established",
];

function readIntroShouldRun(): boolean {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    return true;
  } catch {
    return false;
  }
}

export function CinematicIntro() {
  /** Always false on first paint so SSR and client markup match (no window/sessionStorage on server). */
  const [visible, setVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (readIntroShouldRun()) setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const line = LINES[lineIndex];
    if (line === undefined) {
      const t = setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
        setVisible(false);
      }, 420);
      return () => clearTimeout(t);
    }
    if (chars < line.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setChars(0);
    }, 280);
    return () => clearTimeout(t);
  }, [visible, lineIndex, chars]);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          key="intro"
          className="fixed inset-0 z-[400] flex items-center justify-center bg-[radial-gradient(circle_at_50%_20%,#12182b_0%,#020308_70%)] px-6"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden
        >
          <div className="w-full max-w-lg rounded-2xl border border-border-subtle/80 bg-bg-overlay px-6 py-8 shadow-[0_0_60px_rgba(8,247,163,0.08)] backdrop-blur-xl">
            <div className="mb-4 font-mono text-sm tracking-wide text-accent">
              Hithaishi@root:~
            </div>
            <pre className="min-h-[7.5rem] whitespace-pre-wrap font-mono text-xs leading-relaxed text-text-muted sm:text-sm">
              {LINES.slice(0, lineIndex).join("\n")}
              {lineIndex < LINES.length ? "\n" : ""}
              {lineIndex < LINES.length
                ? LINES[lineIndex]?.slice(0, chars)
                : ""}
              <span className="animate-pulse text-accent">▍</span>
            </pre>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
