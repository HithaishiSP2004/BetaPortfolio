"use client";

import { FileDown, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { RESUMES } from "@/config/resumes";
import { ContactTerminal } from "@/components/sections/contact-terminal";

export function ContactBand() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:pb-32 md:pt-28"
    >
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
            Signal channel
          </p>
          <h2
            id="contact-heading"
            className="text-fluid-h2 mt-3 font-semibold tracking-tight"
          >
            Open frequency — terminal uplink, Firestore archive, GA4 when
            enabled.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href="mailto:sphithaishi2004@gmail.com"
              className="flex items-start gap-3 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  Email
                </div>
                <div className="break-all text-sm">sphithaishi2004@gmail.com</div>
              </div>
            </a>
            <a
              href="tel:+919019822388"
              className="flex items-start gap-3 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Phone className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  Phone
                </div>
                <div className="text-sm">+91 90198 22388</div>
              </div>
            </a>
            <div className="flex items-start gap-3 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  Location
                </div>
                <div className="text-sm">Karnataka, India</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="https://www.linkedin.com/in/hithaishi-s-p-192a0a244/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4 transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <Linkedin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  LinkedIn
                </div>
                <div className="text-sm">Profile &amp; experience</div>
              </div>
            </a>
            <a
              href="https://github.com/HithaishiSP2004"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4 transition-colors hover:border-violet/50 hover:text-violet"
            >
              <Github className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                  GitHub
                </div>
                <div className="text-sm">Code &amp; experiments</div>
              </div>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.11} className="mt-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted">
            Resumes (PDF)
          </p>
          <div className="flex flex-wrap gap-3">
            {RESUMES.map((r) => (
              <a
                key={r.id}
                href={r.href}
                download={r.downloadAs}
                className="inline-flex items-center gap-2 rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
              >
                <FileDown className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {r.label}
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ContactTerminal />
      </SectionContainer>
    </section>
  );
}
