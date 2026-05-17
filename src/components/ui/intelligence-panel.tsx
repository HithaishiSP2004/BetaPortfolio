"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

type IntelligencePanelProps = {
  open: boolean;
  onClose: () => void;
  /** AnimatePresence key when content swaps */
  panelKey: string;
  zIndex?: number;
  maxWidthClass?: string;
  accentBarClass: string;
  ariaLabelledBy: string;
  closeLabel?: string;
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

function usePanelTilt(enabled: boolean) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!enabled) return;
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ rx: py * -5, ry: px * 6 });
    },
    [enabled]
  );

  const reset = useCallback(() => setTilt({ rx: 0, ry: 0 }), []);

  return { tilt, onMove, reset };
}

function BackdropParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
      aria-hidden
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-32 w-32 rounded-full bg-accent/10 blur-3xl"
          style={{
            left: `${12 + i * 16}%`,
            top: `${8 + (i % 3) * 28}%`,
            animation: `panel-drift ${8 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

export function IntelligencePanelSection({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("space-y-3", className)}>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-text-primary">
        {title}
      </h3>
      {children}
    </section>
  );
}

export function IntelligencePanel({
  open,
  onClose,
  panelKey,
  zIndex = 500,
  maxWidthClass = "max-w-3xl",
  accentBarClass,
  ariaLabelledBy,
  closeLabel = "Close panel",
  header,
  children,
  footer,
}: IntelligencePanelProps) {
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { tilt, onMove, reset } = usePanelTilt(!reduced);

  useFocusTrap(open, panelRef);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("button[data-close]")?.focus();
    }, 80);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, panelKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {open ? (
        <m.div
          key={panelKey}
          className="fixed inset-0 flex items-end justify-center sm:items-center sm:p-6"
          style={{ zIndex }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={ariaLabelledBy}
        >
          <m.button
            type="button"
            aria-label="Close dialog"
            className="absolute inset-0 bg-bg-base/88 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <BackdropParticles />

          <m.div
            ref={panelRef}
            className={cn(
              "relative z-10 flex max-h-[min(92dvh,920px)] w-full flex-col overflow-hidden rounded-t-3xl border border-accent/20 bg-bg-raised/95 shadow-[0_-20px_100px_rgba(0,0,0,0.65),0_0_0_1px_rgba(8,247,163,0.08)] backdrop-blur-xl sm:rounded-3xl sm:shadow-[0_32px_120px_rgba(0,0,0,0.6),0_0_60px_rgba(8,247,163,0.06)]",
              maxWidthClass
            )}
            initial={
              reduced
                ? { opacity: 0, y: 20 }
                : { opacity: 0, scale: 0.9, rotateX: 10, y: 48 }
            }
            animate={
              reduced
                ? { opacity: 1, y: 0 }
                : { opacity: 1, scale: 1, rotateX: 0, y: 0 }
            }
            exit={
              reduced
                ? { opacity: 0, y: 16 }
                : { opacity: 0, scale: 0.94, rotateX: 6, y: 32 }
            }
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            style={
              reduced
                ? undefined
                : {
                    transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                  }
            }
            onPointerMove={onMove}
            onPointerLeave={reset}
            onPointerCancel={reset}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-t-3xl opacity-[0.07] motion-reduce:hidden [animation:contact-scan_14s_linear_infinite] sm:rounded-3xl"
              style={{
                backgroundImage:
                  "linear-gradient(105deg, transparent 40%, rgba(8,247,163,0.45) 50%, transparent 60%)",
                backgroundSize: "200% 100%",
              }}
            />
            <div className={cn("relative h-1 w-full shrink-0", accentBarClass)} />

            <div className="relative flex items-start justify-between gap-4 border-b border-border-subtle/60 px-6 py-5">
              <div className="min-w-0 flex-1">{header}</div>
              <button
                type="button"
                data-close
                onClick={onClose}
                aria-label={closeLabel}
                className="shrink-0 rounded-xl border border-border-subtle/80 bg-bg-overlay/50 p-2 text-text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
              {children}
            </div>

            {footer ? (
              <div className="relative border-t border-border-subtle/60 bg-bg-base/40 px-6 py-4">
                {footer}
              </div>
            ) : null}
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
