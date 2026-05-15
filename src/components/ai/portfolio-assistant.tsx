"use client";

import { AnimatePresence, m } from "framer-motion";
import { Loader2, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { getFallbackAssistantReply } from "@/lib/ai/fallback-replies";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useAssistantStore } from "@/store/assistant-store";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME: Msg = {
  role: "assistant",
  content:
    "Ask anything about Hithaishi's projects, hackathons, stack, or how to collaborate. I prioritise facts from this site — if live AI is enabled, answers come from Gemini using the same knowledge base.",
};

export function PortfolioAssistant() {
  const open = useAssistantStore((s) => s.open);
  const setOpen = useAssistantStore((s) => s.setOpen);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(open, panelRef);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setOfflineNote(null);
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        code?: string;
        error?: string;
      };

      if (data.code === "NO_API_KEY") {
        const fb = getFallbackAssistantReply(text);
        setMessages((m) => [...m, { role: "assistant", content: fb }]);
        setOfflineNote(
          "Live model off — set GEMINI_API_KEY in .env.local for Gemini 2.0 Flash."
        );
        setLoading(false);
        return;
      }

      if (data.ok && typeof data.reply === "string") {
        const reply = data.reply;
        setMessages((m) => [...m, { role: "assistant", content: reply }]);
        setLoading(false);
        return;
      }

      const fb = getFallbackAssistantReply(
        `${text} ${data.error ?? "error"}`
      );
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `${fb}\n\n_(Request failed: ${data.error ?? res.status})_`,
        },
      ]);
      setOfflineNote("Fell back to offline answers.");
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: getFallbackAssistantReply(text) },
      ]);
      setOfflineNote("Network error — showing offline reply.");
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  return (
    <>
      <m.button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="portfolio-assistant-panel"
        onClick={() => setOpen(!open)}
        className={cn(
          "fixed bottom-24 right-4 z-[515] flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-bg-overlay/95 text-accent shadow-[0_0_40px_rgba(8,247,163,0.25)] backdrop-blur-xl transition-transform hover:scale-105 md:bottom-8",
          open && "ring-2 ring-accent"
        )}
      >
        <span className="sr-only">Open portfolio AI assistant</span>
        <Sparkles className="h-6 w-6" aria-hidden />
      </m.button>

      <AnimatePresence>
        {open ? (
          <m.div
            ref={panelRef}
            id="portfolio-assistant-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed bottom-0 right-0 z-[520] flex max-h-[min(88dvh,640px)] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-border-subtle/90 bg-bg-raised shadow-[0_-16px_80px_rgba(0,0,0,0.55)] md:bottom-8 md:right-6 md:max-h-[min(78dvh,580px)] md:rounded-3xl"
          >
            <header className="flex items-center justify-between border-b border-border-subtle/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-accent" aria-hidden />
                <div>
                  <div className="text-sm font-semibold text-text-primary">
                    Ask Hithaishi
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Gemini · portfolio context
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-border-subtle/70 p-2 text-text-muted hover:text-accent"
                aria-label="Close assistant"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {offlineNote ? (
              <p className="border-b border-border-subtle/50 bg-accent/5 px-4 py-2 font-mono text-[11px] text-accent">
                {offlineNote}
              </p>
            ) : null}

            <div
              ref={listRef}
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[95%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "ml-auto bg-accent/15 text-text-primary"
                      : "mr-auto border border-border-subtle/60 bg-surface-elevated/50 text-text-muted"
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {loading ? (
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  Thinking…
                </div>
              ) : null}
            </div>

            <footer className="border-t border-border-subtle/70 p-3">
              <div className="flex gap-2 rounded-xl border border-border-subtle/80 bg-bg-base/50 p-2">
                <textarea
                  ref={inputRef}
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                  placeholder="e.g. Summarise the ransomware project…"
                  className="min-h-[44px] flex-1 resize-none bg-transparent px-2 py-1 text-sm text-text-primary outline-none placeholder:text-text-muted"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => void send()}
                  disabled={loading || !input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-lg bg-accent text-bg-base disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </footer>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
