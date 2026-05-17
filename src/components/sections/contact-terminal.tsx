"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Loader2,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useCallback, useId, useState } from "react";

import { MagneticButton } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

const QUICK_SUBJECTS = [
  "Collaboration / project",
  "Speaking / workshop",
  "Internship / hiring",
] as const;

export function ContactTerminal() {
  const formId = useId();
  const hpId = `${formId}-hp`;
  const reduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [stored, setStored] = useState<boolean | null>(null);
  const [logLine, setLogLine] = useState("Awaiting uplink…");

  const reset = useCallback(() => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setHoneypot("");
    setStatus("idle");
    setError(null);
    setStored(null);
    setLogLine("Awaiting uplink…");
  }, []);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (status === "submitting") return;
      setError(null);
      setStored(null);
      setStatus("submitting");
      setLogLine("Handshake → TLS → POST /api/contact");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _website: honeypot,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          stored?: boolean;
          error?: string;
        };

        if (!data.ok) {
          setError(data.error ?? `Request failed (${res.status})`);
          setStatus("error");
          setLogLine("Transmission rejected.");
          return;
        }

        setStored(data.stored ?? false);
        setStatus("success");
        setLogLine(
          data.stored
            ? "Packet persisted to Firestore."
            : "Acknowledged (Firestore not configured on server)."
        );
      } catch {
        setError("Network error. Try again or use email.");
        setStatus("error");
        setLogLine("Carrier lost.");
      }
    },
    [email, honeypot, message, name, status, subject]
  );

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
      <m.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-accent/25 bg-bg-raised/80 p-6 shadow-[0_0_60px_rgba(8,247,163,0.08)] backdrop-blur-xl md:p-8"
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 opacity-[0.12]",
            !reduceMotion && "[animation:contact-scan_7s_linear_infinite]"
          )}
          style={{
            backgroundImage: `linear-gradient(105deg, transparent 40%, rgba(8,247,163,0.35) 50%, transparent 60%)`,
            backgroundSize: "200% 100%",
          }}
        />
        <div className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          <Terminal className="h-4 w-4" aria-hidden />
          Uplink console
        </div>
        <p className="relative mt-4 text-sm leading-relaxed text-text-muted">
          One secure channel to Firestore (when Admin credentials are set).
          Honeypot + hourly rate limit on the server; no third-party captcha
          widget.
        </p>
        <div
          className="relative mt-6 rounded-2xl border border-border-subtle/80 bg-surface-elevated/40 p-4 font-mono text-xs text-text-muted"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-2 text-accent/90">
            <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden />
            {logLine}
          </div>
          <div className="mt-3 space-y-1 border-t border-border-subtle/50 pt-3 text-[11px] text-text-muted/90">
            <div>route: /api/contact</div>
            <div>collection: contact_submissions</div>
          </div>
        </div>
      </m.div>

      <m.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl border border-border-subtle/80 bg-surface-elevated/35 p-6 backdrop-blur-xl md:p-8"
      >
        <div className="flex flex-wrap gap-2" aria-label="Quick subject tags">
          {QUICK_SUBJECTS.map((s) => (
            <MagneticButton
              key={s}
              type="button"
              strength={0.16}
              cursorTone="ghost"
              onClick={() => setSubject(s)}
              className="rounded-full border border-border-subtle/80 bg-bg-overlay/60 px-3 py-1 text-xs font-medium text-text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              {s}
            </MagneticButton>
          ))}
        </div>

        <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
          <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor={hpId}>Leave blank</label>
            <input
              id={hpId}
              name="_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              aria-hidden="true"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${formId}-name`}
                className="text-xs font-medium uppercase tracking-wide text-text-muted"
              >
                Name
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === "submitting" || status === "success"}
                className="mt-1.5 w-full rounded-xl border border-border-subtle/80 bg-bg-base/80 px-3 py-2.5 text-sm outline-none transition-[box-shadow,border-color] focus:border-accent/50 focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
                autoComplete="name"
              />
            </div>
            <div>
              <label
                htmlFor={`${formId}-email`}
                className="text-xs font-medium uppercase tracking-wide text-text-muted"
              >
                Email
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "submitting" || status === "success"}
                className="mt-1.5 w-full rounded-xl border border-border-subtle/80 bg-bg-base/80 px-3 py-2.5 text-sm outline-none transition-[box-shadow,border-color] focus:border-accent/50 focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${formId}-subject`}
              className="text-xs font-medium uppercase tracking-wide text-text-muted"
            >
              Subject <span className="font-normal normal-case">(optional)</span>
            </label>
            <input
              id={`${formId}-subject`}
              name="subject"
              maxLength={200}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              disabled={status === "submitting" || status === "success"}
              className="mt-1.5 w-full rounded-xl border border-border-subtle/80 bg-bg-base/80 px-3 py-2.5 text-sm outline-none transition-[box-shadow,border-color] focus:border-accent/50 focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor={`${formId}-message`}
              className="text-xs font-medium uppercase tracking-wide text-text-muted"
            >
              Message <span className="text-text-muted/70">(10+ chars)</span>
            </label>
            <textarea
              id={`${formId}-message`}
              name="message"
              required
              rows={5}
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status === "submitting" || status === "success"}
              className="mt-1.5 w-full resize-y rounded-xl border border-border-subtle/80 bg-bg-base/80 px-3 py-2.5 text-sm outline-none transition-[box-shadow,border-color] focus:border-accent/50 focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
            />
          </div>

          <div
            className="min-h-[1.25rem] text-sm text-violet"
            role="status"
            aria-live="polite"
          >
            {error}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "submitting" || status === "success"}
              aria-busy={status === "submitting"}
              className={cn(
                "inline-flex items-center gap-2 rounded-2xl border border-accent/50 bg-accent/15 px-5 py-2.5 text-sm font-semibold text-accent transition-[transform,box-shadow] hover:bg-accent/25 disabled:pointer-events-none disabled:opacity-50",
                status === "success" && "border-emerald-500/50 text-emerald-400"
              )}
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Encrypting…
                </>
              ) : status === "success" ? (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                  Sent
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden />
                  Transmit
                </>
              )}
            </button>
            {status === "success" ? (
              <button
                type="button"
                onClick={reset}
                className="text-xs font-medium uppercase tracking-wide text-text-muted underline-offset-4 hover:text-accent hover:underline"
              >
                New message
              </button>
            ) : null}
          </div>

          <AnimatePresence>
            {status === "success" && stored === false ? (
              <m.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200/90"
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                Server received your message, but Firestore writes are off until
                you set Firebase Admin env vars (see README).
              </m.p>
            ) : null}
          </AnimatePresence>
        </form>
      </m.div>
    </div>
  );
}
