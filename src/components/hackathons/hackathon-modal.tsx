"use client";

import { ExternalLink } from "lucide-react";
import { useRef } from "react";

import {
  IntelligencePanel,
  IntelligencePanelSection,
} from "@/components/ui/intelligence-panel";
import { getHackathonById } from "@/data/hackathons";
import type { Hackathon } from "@/types/hackathon";
import { useHackathonModal } from "@/store/hackathon-modal";

const accentBar: Record<string, string> = {
  accent: "bg-accent",
  cyan: "bg-cyan",
  violet: "bg-violet",
};

export function HackathonModal() {
  const openId = useHackathonModal((s) => s.openId);
  const close = useHackathonModal((s) => s.close);
  const cached = useRef<Hackathon | null>(null);

  const hackathon = openId ? getHackathonById(openId) : undefined;
  if (hackathon) cached.current = hackathon;
  const h = hackathon ?? cached.current;

  if (!h) return null;

  return (
    <IntelligencePanel
      open={Boolean(openId)}
      onClose={close}
      panelKey={openId ?? h.id}
      zIndex={510}
      maxWidthClass="max-w-2xl"
      accentBarClass={accentBar[h.accent] ?? "bg-violet"}
      ariaLabelledBy="hack-modal-title"
      closeLabel="Close hackathon details"
      header={
        <>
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
          <p className="mt-2 text-sm text-text-muted">{h.tagline}</p>
        </>
      }
    >
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] uppercase text-text-muted">
            Stack
          </dt>
          <dd className="mt-1 text-text-primary">{h.techStack}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase text-text-muted">Team</dt>
          <dd className="mt-1 text-text-primary">{h.team}</dd>
        </div>
        {h.meta.map((m) => (
          <div key={m.label}>
            <dt className="font-mono text-[10px] uppercase text-text-muted">
              {m.label}
            </dt>
            <dd className="mt-1 text-text-primary">{m.value}</dd>
          </div>
        ))}
      </dl>

      <IntelligencePanelSection title="Problem frame" className="mt-6">
        <p className="text-sm leading-relaxed text-text-muted">{h.problem}</p>
      </IntelligencePanelSection>

      <IntelligencePanelSection title="Field report" className="mt-6">
        <p className="text-sm leading-relaxed text-text-muted">{h.overview}</p>
      </IntelligencePanelSection>

      <IntelligencePanelSection title="Build log" className="mt-6">
        <ul className="space-y-2">
          {h.highlights.map((line, i) => (
            <li key={i} className="flex gap-2 text-sm text-text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
              {line}
            </li>
          ))}
        </ul>
      </IntelligencePanelSection>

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
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </div>
      ) : null}
    </IntelligencePanel>
  );
}
