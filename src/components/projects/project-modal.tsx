"use client";

import { ExternalLink } from "lucide-react";
import { useRef } from "react";

import {
  IntelligencePanel,
  IntelligencePanelSection,
} from "@/components/ui/intelligence-panel";
import { getProjectById } from "@/data/projects";
import type { Project } from "@/types/project";
import { useProjectModal } from "@/store/project-modal";

const accentBar: Record<string, string> = {
  accent: "bg-accent",
  cyan: "bg-cyan",
  violet: "bg-violet",
  rose: "bg-rose-400",
};

export function ProjectModal() {
  const openId = useProjectModal((s) => s.openId);
  const close = useProjectModal((s) => s.close);
  const cached = useRef<Project | null>(null);

  const project = openId ? getProjectById(openId) : undefined;
  if (project) cached.current = project;
  const p = project ?? cached.current;

  if (!p) return null;

  return (
    <IntelligencePanel
      open={Boolean(openId)}
      onClose={close}
      panelKey={openId ?? p.id}
      zIndex={500}
      maxWidthClass="max-w-3xl"
      accentBarClass={accentBar[p.accent] ?? "bg-accent"}
      ariaLabelledBy="project-modal-title"
      closeLabel="Close project details"
      header={
        <>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {p.type}
          </p>
          <h2
            id="project-modal-title"
            className="mt-1 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
          >
            {p.title}
          </h2>
          <p className="mt-2 font-mono text-sm text-accent">{p.stack}</p>
          <p className="mt-1 text-sm text-text-muted">{p.period}</p>
        </>
      }
    >
      <IntelligencePanelSection title="Overview">
        <p className="text-sm leading-relaxed text-text-muted md:text-base">
          {p.overview}
        </p>
      </IntelligencePanelSection>

      <IntelligencePanelSection title="Build log" className="mt-8">
        <ul className="space-y-2.5">
          {p.highlights.map((h, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed text-text-muted"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </IntelligencePanelSection>

      <IntelligencePanelSection title="Stack tags" className="mt-8">
        <div className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-border-subtle/70 bg-surface-elevated/60 px-2.5 py-1 text-xs text-text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </IntelligencePanelSection>

      {p.links.length > 0 ? (
        <div className="mt-10 flex flex-wrap gap-3">
          {p.links.map((link) => (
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
    </IntelligencePanel>
  );
}
