"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  FileText,
  Mic,
  Newspaper,
} from "lucide-react";
import { useMemo, useState } from "react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { BLOG_POSTS, MEDIUM_PROFILE } from "@/data/blogs";
import {
  RESEARCH_FILTERS,
  RESEARCH_PAPERS,
  SPEAKING,
} from "@/data/research";
import type { ResearchFilter } from "@/types/research";
import { cn } from "@/lib/utils";

export function ResearchHub() {
  const [filter, setFilter] = useState<ResearchFilter>("all");

  const panels = useMemo(() => {
    const show = (id: ResearchFilter) => filter === "all" || filter === id;
    return {
      blogs: show("blogs"),
      papers: show("papers"),
      speaking: show("speaking"),
    };
  }, [filter]);

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Knowledge archive
          </p>
          <h2
            id="research-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight"
          >
            Research lab — blogs, papers, and community signal in one hub.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Data-driven from `src/data/*` today; swap in MDX / Contentlayer when you
            want file-based publishing without touching layout code.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10" delay={0.05}>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter research content"
          >
            {RESEARCH_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-accent/60 bg-accent/15 text-accent"
                      : "border-border-subtle/70 bg-surface-elevated/40 text-text-muted hover:border-accent/30 hover:text-text-primary"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {panels.blogs ? (
              <m.article
                key="blogs"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-border-subtle/80 bg-surface-elevated/40 p-6 backdrop-blur-md"
              >
                <div className="mb-4 flex items-center gap-2 text-accent">
                  <Newspaper className="h-5 w-5" aria-hidden />
                  <h3 className="text-lg font-semibold text-text-primary">
                    Medium
                  </h3>
                </div>
                <p className="mb-4 text-sm text-text-muted">
                  Long-form notes on security, AI, and shipping software.
                </p>
                <ul className="space-y-3">
                  {BLOG_POSTS.map((b) => (
                    <li key={b.id}>
                      <a
                        href={b.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col gap-1 rounded-xl border border-transparent px-2 py-2 transition-colors hover:border-border-subtle/80 hover:bg-bg-base/30"
                      >
                        <span className="flex items-start justify-between gap-2">
                          <span className="font-medium text-text-primary group-hover:text-accent">
                            {b.title}
                          </span>
                          {b.draft ? (
                            <span className="shrink-0 rounded bg-violet/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-violet">
                              draft
                            </span>
                          ) : null}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {b.date}
                        </span>
                        {b.excerpt ? (
                          <span className="text-xs text-text-muted">{b.excerpt}</span>
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={MEDIUM_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  View profile on Medium
                  <ExternalLink className="h-4 w-4" />
                </a>
              </m.article>
            ) : null}

            {panels.papers ? (
              <m.article
                key="papers"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-border-subtle/80 bg-surface-elevated/40 p-6 backdrop-blur-md"
              >
                <div className="mb-4 flex items-center gap-2 text-cyan">
                  <FileText className="h-5 w-5" aria-hidden />
                  <h3 className="text-lg font-semibold text-text-primary">
                    Papers
                  </h3>
                </div>
                <p className="mb-4 text-sm text-text-muted">
                  Academic and journal contributions.
                </p>
                <ul className="space-y-4">
                  {RESEARCH_PAPERS.map((p) => (
                    <li
                      key={p.id}
                      className="rounded-xl border border-border-subtle/60 bg-bg-base/25 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium leading-snug text-text-primary">
                          {p.title}
                        </span>
                        {p.draft ? (
                          <span className="shrink-0 font-mono text-[10px] uppercase text-text-muted">
                            wip
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 text-xs text-text-muted">
                        {p.venue} · {p.year}
                      </div>
                      {p.href ? (
                        <a
                          href={p.href}
                          className="mt-2 inline-flex items-center gap-1 text-sm text-accent"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          PDF / link
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <p className="mt-2 font-mono text-xs text-text-muted">
                          PDF link pending
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </m.article>
            ) : null}

            {panels.speaking ? (
              <m.article
                key="speaking"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-border-subtle/80 bg-surface-elevated/40 p-6 backdrop-blur-md"
              >
                <div className="mb-4 flex items-center gap-2 text-violet">
                  <Mic className="h-5 w-5" aria-hidden />
                  <h3 className="text-lg font-semibold text-text-primary">
                    Speaking
                  </h3>
                </div>
                <p className="mb-4 text-sm text-text-muted">
                  Workshops and campus programs.
                </p>
                <ul className="relative space-y-0 border-l border-border-subtle/80 pl-5">
                  {SPEAKING.map((s) => (
                    <li key={s.id} className="relative pb-8 last:pb-0">
                      <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-violet bg-bg-raised" />
                      <div className="font-medium text-text-primary">{s.title}</div>
                      <div className="mt-1 font-mono text-xs text-text-muted">
                        {s.venue} · {s.date}
                      </div>
                    </li>
                  ))}
                </ul>
              </m.article>
            ) : null}
          </AnimatePresence>
        </div>

        <ScrollReveal className="mt-10" delay={0.08}>
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-border-subtle/70 bg-bg-base/30 px-4 py-3 font-mono text-xs text-text-muted">
            <BookOpen className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span>
              Future: add <code className="text-accent/90">content/blogs/*.mdx</code>{" "}
              and wire Contentlayer — layout already isolates data from presentation.
            </span>
          </div>
        </ScrollReveal>
      </SectionContainer>
    </section>
  );
}
