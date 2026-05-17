"use client";

import { useRef } from "react";

import {
  IntelligencePanel,
  IntelligencePanelSection,
} from "@/components/ui/intelligence-panel";
import { getEducationById } from "@/data/education";
import type { EducationNode } from "@/types/education";
import { useEducationPanel } from "@/store/education-panel";

const accentBar: Record<EducationNode["accent"], string> = {
  accent: "bg-accent",
  cyan: "bg-cyan",
  violet: "bg-violet",
};

const kindLabel: Record<EducationNode["kind"], string> = {
  degree: "Academic degree",
  certification: "Certification track",
  achievement: "Achievement",
};

export function EducationModal() {
  const openId = useEducationPanel((s) => s.openId);
  const close = useEducationPanel((s) => s.close);
  const cached = useRef<EducationNode | null>(null);

  const node = openId ? getEducationById(openId) : undefined;
  if (node) cached.current = node;
  const n = node ?? cached.current;

  if (!n) return null;

  return (
    <IntelligencePanel
      open={Boolean(openId)}
      onClose={close}
      panelKey={openId ?? n.id}
      zIndex={505}
      maxWidthClass="max-w-2xl"
      accentBarClass={accentBar[n.accent]}
      ariaLabelledBy="education-modal-title"
      closeLabel="Close education dossier"
      header={
        <>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {kindLabel[n.kind]} · {n.status.replace("-", " ")}
          </p>
          <h2
            id="education-modal-title"
            className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            {n.title}
          </h2>
          <p className="mt-1 text-sm text-accent">{n.organization}</p>
          <p className="mt-1 font-mono text-xs text-text-muted">{n.period}</p>
        </>
      }
    >
      <IntelligencePanelSection title="Overview">
        <p className="text-sm leading-relaxed text-text-muted">{n.overview}</p>
      </IntelligencePanelSection>

      <IntelligencePanelSection title="Domain signal" className="mt-8">
        <ul className="space-y-3">
          {n.domains.map((d) => (
            <li key={d.label}>
              <div className="mb-1 flex justify-between font-mono text-[10px] uppercase text-text-muted">
                <span>{d.label}</span>
                <span>{d.level}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-border-subtle/60">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-700"
                  style={{ width: `${d.level}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </IntelligencePanelSection>

      {n.coursework && n.coursework.length > 0 ? (
        <IntelligencePanelSection title="Coursework" className="mt-8">
          <ul className="space-y-2">
            {n.coursework.map((c) => (
              <li
                key={c}
                className="flex gap-2 text-sm text-text-muted before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-cyan before:content-['']"
              >
                {c}
              </li>
            ))}
          </ul>
        </IntelligencePanelSection>
      ) : null}

      {n.highlights && n.highlights.length > 0 ? (
        <IntelligencePanelSection title="Highlights" className="mt-8">
          <ul className="space-y-2">
            {n.highlights.map((h, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-text-muted before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-violet before:content-['']"
              >
                {h}
              </li>
            ))}
          </ul>
        </IntelligencePanelSection>
      ) : null}
    </IntelligencePanel>
  );
}
