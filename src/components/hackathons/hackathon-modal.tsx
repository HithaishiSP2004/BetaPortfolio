"use client";

import { AnimatePresence, m } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { getHackathonById } from "@/data/hackathons";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useHackathonModal } from "@/store/hackathon-modal";
import { cn } from "@/lib/utils";

const bar: Record<string, string> = {
  accent: "bg-accent",
  cyan: "bg-cyan",
  violet: "bg-violet",
};

export function HackathonModal() {
  const [mounted, setMounted] = useState(false);
  const openId = useHackathonModal((s) => s.openId);
  const close = useHackathonModal((s) => s.close);
  const panelRef = useRef<HTMLDivElement>(null);
  const h = openId ? getHackathonById(openId) : undefined;

  useFocusTrap(Boolean(openId && h), panelRef);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!openId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("button[data-close]")?.focus();
    }, 50);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [openId]);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, close]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {h ? (
        <m.div
          key={h.id}
          className="fixed inset-0 z-[510] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hack-modal-title"
        >
          <m.div
            role="presentation"
            className="absolute inset-0 bg-bg-base/85 backdrop-blur-sm"
            onClick={close}
          />
          <m.div
            ref={panelRef}
            className="relative z-10 flex max-h-[min(92dvh,900px)] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-border-subtle/90 bg-bg-raised sm:rounded-3xl"
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={cn("h-1 w-full", bar[h.accent] ?? "bg-violet")} />
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle/60 px-6 py-5">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-violet">
                  {h.badge}
                </p>
                <h2
                  id="hack-modal-title"
                  className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
                >
                  {h.title}
                </h2>
                <p className="mt-1 text-sm text-accent">{h.subtitle}</p>
              </div>
              <button
                type="button"
                data-close
                onClick={close}
                aria-label="Close hackathon details"
                className="shrink-0 rounded-xl border border-border-subtle/80 p-2 text-text-muted hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-text-muted">
                    Stack
                  </dt>
                  <dd className="mt-1 text-text-primary">{h.techStack}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-text-muted">
                    Team
                  </dt>
                  <dd className="mt-1 text-text-primary">{h.team}</dd>
                </div>
              </dl>

              <section className="mt-6 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-text-primary">
                  Problem frame
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{h.problem}</p>
              </section>

              <section className="mt-6 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-text-primary">
                  Field report
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{h.overview}</p>
              </section>

              <section className="mt-6">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-primary">
                  Build log
                </h3>
                <ul className="space-y-2">
                  {h.highlights.map((line, i) => (
                    <li key={i} className="flex gap-2 text-sm text-text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      {line}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-6 flex flex-wrap gap-2">
                {h.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border-subtle/60 bg-surface-elevated/50 px-2 py-0.5 text-[11px] text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {h.links.length > 0 ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {h.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-violet px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {l.label}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
