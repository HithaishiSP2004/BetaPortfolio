"use client";

import { m } from "framer-motion";
import { Pause, Play, Radio, Terminal } from "lucide-react";
import { useRef } from "react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { useTerminalPlayback } from "@/hooks/use-terminal-playback";
import { cn } from "@/lib/utils";
import type { TerminalStatus } from "@/types/terminal";

const STATUS_STYLES: Record<TerminalStatus, string> = {
  ok: "text-accent",
  running: "text-cyan",
  warn: "text-amber-400",
  info: "text-violet",
};

function StatusDot({ status }: { status: TerminalStatus }) {
  return (
    <span
      className={cn(
        "inline-block h-2 w-2 rounded-full",
        status === "running" && "animate-pulse bg-cyan",
        status === "ok" && "bg-accent",
        status === "warn" && "bg-amber-400",
        status === "info" && "bg-violet"
      )}
      aria-hidden
    />
  );
}

function MatrixRain() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04] motion-reduce:hidden"
      aria-hidden
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-accent to-transparent"
          style={{
            left: `${8 + i * 8}%`,
            animation: `terminal-rain ${6 + (i % 4)}s linear infinite`,
            animationDelay: `${i * 0.35}s`,
          }}
        />
      ))}
    </div>
  );
}

export function LiveIntelligenceTerminal() {
  const sectionRef = useRef<HTMLElement>(null);
  const {
    log,
    activeCmd,
    status,
    visible,
    done,
    logEndRef,
    progress,
  } = useTerminalPlayback(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="overview"
      aria-labelledby="terminal-heading"
      className="relative scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <MatrixRain />

      <SectionContainer wide className="relative">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Live intelligence
          </p>
          <h2
            id="terminal-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight text-text-primary"
          >
            Operations terminal — live feed from projects, hacks, and research.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted 2xl:max-w-3xl">
            Scroll-driven playback: commands auto-run while this section is in
            view, pause when you leave, resume where you left off. Data syncs
            from <code className="text-accent/90">src/data/*</code>.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-10">
          <m.div
            className="relative overflow-hidden rounded-3xl border border-accent/20 bg-bg-raised/90 shadow-[0_0_80px_rgba(8,247,163,0.08)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07] motion-reduce:hidden [animation:contact-scan_12s_linear_infinite]"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 40%, rgba(8,247,163,0.4) 50%, transparent 60%)",
                backgroundSize: "200% 100%",
              }}
              aria-hidden
            />

            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle/70 px-4 py-3 md:px-6">
              <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                <Terminal className="h-4 w-4 text-accent" aria-hidden />
                hithaishi@nextin-intel
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                <span className="flex items-center gap-1.5">
                  <StatusDot status={status} />
                  <span className={STATUS_STYLES[status]}>
                    {done ? "idle" : visible ? "live" : "paused"}
                  </span>
                </span>
                <span className="hidden items-center gap-1 sm:flex">
                  {visible ? (
                    <Play className="h-3 w-3 text-accent" aria-hidden />
                  ) : (
                    <Pause className="h-3 w-3 text-amber-400" aria-hidden />
                  )}
                  {visible ? "in viewport" : "standby"}
                </span>
                <span className="flex items-center gap-1">
                  <Radio className="h-3 w-3 text-cyan" aria-hidden />
                  {Math.round(progress * 100)}%
                </span>
              </div>
            </header>

            <div
              className="relative max-h-[min(52vh,520px)] min-h-[280px] overflow-y-auto overscroll-contain px-4 py-4 font-mono text-[11px] leading-relaxed sm:text-xs md:px-6 md:py-5"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Terminal output"
            >
              {log.map((line) => (
                <div
                  key={line.id}
                  className={cn(
                    "mb-1 whitespace-pre-wrap",
                    line.kind === "command"
                      ? "text-accent"
                      : "text-text-muted sm:pl-2"
                  )}
                >
                  {line.kind === "command" ? (
                    <>
                      <span className="text-text-muted/80">$ </span>
                      {line.text}
                    </>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
              {activeCmd ? (
                <div className="text-accent">
                  <span className="text-text-muted/80">$ </span>
                  {activeCmd}
                  <span className="animate-pulse text-accent">▍</span>
                </div>
              ) : !done && visible ? (
                <span className="animate-pulse text-accent">▍</span>
              ) : null}
              <div ref={logEndRef} />
            </div>

            <footer className="flex items-center justify-between gap-2 border-t border-border-subtle/60 bg-bg-base/40 px-4 py-2 font-mono text-[10px] text-text-muted md:px-6">
              <span>session: portfolio-uplink · tls1.3</span>
              <span className="truncate text-accent/80">
                {done ? "— end of stream —" : "receiving telemetry…"}
              </span>
            </footer>
          </m.div>
        </ScrollReveal>
      </SectionContainer>
    </section>
  );
}
