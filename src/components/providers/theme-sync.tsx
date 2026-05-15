"use client";

import { useEffect } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { useUiStore } from "@/store/ui-store";

function resolveTheme(mode: "dark" | "light" | "system"): "dark" | "light" {
  if (mode === "system") {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }
  return mode;
}

function applyTheme(resolved: "dark" | "light") {
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.classList.toggle("dark", resolved === "dark");
  root.classList.toggle("light", resolved === "light");
}

export function ThemeSync() {
  const theme = useUiStore((s) => s.theme);
  const motion = useUiStore((s) => s.motion);
  const systemPrefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    applyTheme(resolveTheme(theme));
    if (theme !== "system") return;

    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const handler = () => applyTheme(resolveTheme("system"));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const reduced =
      motion === "reduced" ||
      (motion === "full" && systemPrefersReduced);
    root.dataset.motion = reduced ? "reduced" : "full";
  }, [motion, systemPrefersReduced]);

  return null;
}
