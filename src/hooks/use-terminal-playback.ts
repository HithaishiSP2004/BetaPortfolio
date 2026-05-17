"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import { buildTerminalEntries } from "@/data/terminal-data";
import type { TerminalLogLine, TerminalStatus } from "@/types/terminal";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

const ENTRIES = buildTerminalEntries();

type Phase = "typing-cmd" | "output-line" | "gap" | "done";

function lineId(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

export function useTerminalPlayback(rootRef: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [log, setLog] = useState<TerminalLogLine[]>([]);
  const [activeCmd, setActiveCmd] = useState("");
  const [entryIndex, setEntryIndex] = useState(0);
  const [outputLineIndex, setOutputLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing-cmd");
  const pausedRef = useRef(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const inView = e?.isIntersecting ?? false;
        setVisible(inView);
        pausedRef.current = !inView;
      },
      { threshold: 0.2, rootMargin: "-8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootRef]);

  useEffect(() => {
    if (reduced && log.length === 0) {
      const flat: TerminalLogLine[] = [];
      let n = 0;
      for (const entry of ENTRIES) {
        flat.push({
          id: lineId("cmd", n++),
          kind: "command",
          text: entry.command,
          status: entry.status,
        });
        for (const line of entry.output) {
          flat.push({
            id: lineId("out", n++),
            kind: "output",
            text: line,
            status: entry.status,
          });
        }
      }
      setLog(flat);
      setPhase("done");
      setActiveCmd("");
    }
  }, [reduced, log.length]);

  const scrollLog = useCallback(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, []);

  useEffect(() => {
    if (reduced || phase === "done") return;
    if (pausedRef.current || !visible) return;

    const entry = ENTRIES[entryIndex];
    if (!entry) {
      setPhase("done");
      setActiveCmd("");
      return;
    }

    const tick = window.setTimeout(() => {
      if (pausedRef.current || !visible) return;

      if (phase === "typing-cmd") {
        const cmd = entry.command;
        if (charIndex < cmd.length) {
          setActiveCmd(cmd.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
          return;
        }
        setLog((prev) => [
          ...prev,
          {
            id: lineId(`e${entryIndex}-cmd`, prev.length),
            kind: "command",
            text: cmd,
            status: entry.status,
          },
        ]);
        setActiveCmd("");
        setCharIndex(0);
        if (entry.output.length === 0) {
          setEntryIndex((i) => i + 1);
          setPhase("gap");
        } else {
          setPhase("output-line");
        }
        return;
      }

      if (phase === "output-line") {
        const line = entry.output[outputLineIndex];
        if (line !== undefined) {
          setLog((prev) => [
            ...prev,
            {
              id: lineId(`e${entryIndex}-o${outputLineIndex}`, prev.length),
              kind: "output",
              text: line,
              status: entry.status,
            },
          ]);
        }
        const next = outputLineIndex + 1;
        if (next < entry.output.length) {
          setOutputLineIndex(next);
        } else {
          setOutputLineIndex(0);
          setEntryIndex((i) => i + 1);
          setPhase("gap");
        }
        return;
      }

      if (phase === "gap") {
        setPhase("typing-cmd");
      }
    }, phase === "typing-cmd" ? 28 : phase === "output-line" ? 120 : 380);

    return () => window.clearTimeout(tick);
  }, [
    visible,
    reduced,
    phase,
    entryIndex,
    outputLineIndex,
    charIndex,
  ]);

  useEffect(() => {
    scrollLog();
  }, [log, activeCmd, scrollLog]);

  const status: TerminalStatus =
    phase === "done" ? "ok" : !visible ? "warn" : "running";

  return {
    log,
    activeCmd,
    status,
    visible,
    done: phase === "done",
    logEndRef,
    entryCount: ENTRIES.length,
    progress: Math.min(entryIndex / ENTRIES.length, 1),
  };
}
