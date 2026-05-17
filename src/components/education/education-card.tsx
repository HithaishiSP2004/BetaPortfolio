"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, FileText, GraduationCap } from "lucide-react";
import { useState } from "react";

import { MagneticButton } from "@/components/ui/magnetic";
import { IconWiggle } from "@/components/ui/icon-wiggle";
import type { EducationNode } from "@/types/education";
import { useEducationPanel } from "@/store/education-panel";
import { cn } from "@/lib/utils";

const accentRing: Record<EducationNode["accent"], string> = {
  accent: "border-accent/30 hover:border-accent/50",
  cyan: "border-cyan/30 hover:border-cyan/50",
  violet: "border-violet/30 hover:border-violet/50",
};

const statusColor: Record<EducationNode["status"], string> = {
  active: "text-accent",
  "in-progress": "text-cyan",
  completed: "text-text-muted",
};

export function EducationCard({ node }: { node: EducationNode }) {
  const [expanded, setExpanded] = useState(false);
  const openPanel = useEducationPanel((s) => s.open);

  return (
    <m.article
      layout
      className={cn(
        "overflow-hidden rounded-2xl border bg-surface-elevated/40 backdrop-blur-md transition-colors",
        accentRing[node.accent]
      )}
    >
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="flex w-full items-start gap-4 p-5 text-left"
      >
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle/80 bg-bg-overlay/60",
            node.accent === "accent" && "text-accent",
            node.accent === "cyan" && "text-cyan",
            node.accent === "violet" && "text-violet"
          )}
        >
          <GraduationCap className="h-5 w-5" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              {node.kind.replace("-", " ")}
            </span>
            <span
              className={cn(
                "font-mono text-[10px] uppercase",
                statusColor[node.status]
              )}
            >
              {node.status}
            </span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-text-primary md:text-lg">
            {node.title}
          </h3>
          <p className="text-sm text-text-muted">{node.organization}</p>
          <p className="mt-0.5 font-mono text-xs text-text-muted/80">
            {node.period}
          </p>
        </div>
        {typeof node.progress === "number" ? (
          <div
            className="relative hidden h-14 w-14 shrink-0 sm:block"
            aria-hidden
          >
            <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                className="stroke-border-subtle/60"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                className="stroke-accent"
                strokeWidth="3"
                strokeDasharray={`${node.progress} ${100 - node.progress}`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-accent">
              {node.progress}%
            </span>
          </div>
        ) : null}
        <ChevronDown
          className={cn(
            "mt-1 h-5 w-5 shrink-0 text-text-muted transition-transform",
            expanded && "rotate-180 text-accent"
          )}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle/50"
          >
            <div className="space-y-4 px-5 pb-5 pt-4">
              <p className="text-sm leading-relaxed text-text-muted">
                {node.summary}
              </p>

              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Domain telemetry
                </p>
                {node.domains.slice(0, 4).map((d) => (
                  <div key={d.label}>
                    <div className="mb-0.5 flex justify-between text-[10px] text-text-muted">
                      <span>{d.label}</span>
                      <span>{d.level}%</span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-border-subtle/50">
                      <m.div
                        className="h-full rounded-full bg-accent/90"
                        initial={{ width: 0 }}
                        animate={{ width: `${d.level}%` }}
                        transition={{ duration: 0.6 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <MagneticButton
                type="button"
                strength={0.22}
                cursorTone="primary"
                onClick={() => openPanel(node.id)}
                className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent/20"
              >
                <IconWiggle icon={FileText} className="h-3.5 w-3.5" />
                Open full dossier
              </MagneticButton>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </m.article>
  );
}
