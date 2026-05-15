"use client";

import { AnimatePresence, m } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { getProjectById } from "@/data/projects";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useProjectModal } from "@/store/project-modal";
import { cn } from "@/lib/utils";

const accentBar: Record<string, string> = {
  accent: "bg-accent",
  cyan: "bg-cyan",
  violet: "bg-violet",
  rose: "bg-rose-400",
};

export function ProjectModal() {
  const [mounted, setMounted] = useState(false);
  const openId = useProjectModal((s) => s.openId);
  const close = useProjectModal((s) => s.close);
  const panelRef = useRef<HTMLDivElement>(null);
  const project = openId ? getProjectById(openId) : undefined;

  useFocusTrap(Boolean(openId && project), panelRef);

  useEffect(() => {
    setMounted(true);
  }, []);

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
      {project ? (
        <m.div
          key={project.id}
          className="fixed inset-0 z-[500] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="project-modal-title"
        >
          <m.div
            role="presentation"
            className="absolute inset-0 bg-bg-base/82 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <m.div
            ref={panelRef}
            className="relative z-10 flex max-h-[min(92dvh,920px)] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border-subtle/90 bg-bg-raised shadow-[0_-12px_80px_rgba(0,0,0,0.55)] sm:rounded-3xl sm:shadow-[0_24px_100px_rgba(0,0,0,0.55)]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 28, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={cn(
                "h-1 w-full shrink-0",
                accentBar[project.accent] ?? "bg-accent"
              )}
            />
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle/60 px-6 py-5">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                  {project.type}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 font-mono text-sm text-accent">{project.stack}</p>
                <p className="mt-1 text-sm text-text-muted">{project.period}</p>
              </div>
              <button
                type="button"
                data-close
                onClick={close}
                aria-label="Close project details"
                className="shrink-0 rounded-xl border border-border-subtle/80 p-2 text-text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
              <section className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-text-primary">
                  Overview
                </h3>
                <p className="text-sm leading-relaxed text-text-muted md:text-base">
                  {project.overview}
                </p>
              </section>

              <section className="mt-8 space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-text-primary">
                  Build log
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-primary">
                  Stack tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-border-subtle/70 bg-surface-elevated/60 px-2.5 py-1 text-xs text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {project.links.length > 0 ? (
                <div className="mt-10 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg-base transition-opacity hover:opacity-90"
                    >
                      {link.label}
                      <ExternalLink className="h-4 w-4" aria-hidden />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-10 font-mono text-sm text-text-muted">
                  External links unlock when the build goes public.
                </p>
              )}
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
