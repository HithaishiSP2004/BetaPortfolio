"use client";

import type { Analytics } from "firebase/analytics";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

let analyticsPromise: Promise<Analytics | null> | null = null;

function getFirebaseConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  };
}

function analyticsReady(cfg: ReturnType<typeof getFirebaseConfig>): cfg is Required<
  typeof cfg
> {
  return Boolean(
    cfg.apiKey &&
      cfg.authDomain &&
      cfg.projectId &&
      cfg.storageBucket &&
      cfg.messagingSenderId &&
      cfg.appId &&
      cfg.measurementId
  );
}

async function ensureAnalytics(): Promise<Analytics | null> {
  const cfg = getFirebaseConfig();
  if (!analyticsReady(cfg)) return null;
  if (!analyticsPromise) {
    analyticsPromise = (async () => {
      const { initializeApp, getApps, getApp } = await import("firebase/app");
      const { getAnalytics, isSupported } = await import("firebase/analytics");
      if (!(await isSupported())) return null;
      const app =
        getApps().length > 0
          ? getApp()
          : initializeApp({
              apiKey: cfg.apiKey,
              authDomain: cfg.authDomain,
              projectId: cfg.projectId,
              storageBucket: cfg.storageBucket,
              messagingSenderId: cfg.messagingSenderId,
              appId: cfg.appId,
            });
      return getAnalytics(app);
    })();
  }
  return analyticsPromise;
}

export function FirebaseAnalytics() {
  const pathname = usePathname() ?? "/";
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    void (async () => {
      const analytics = await ensureAnalytics();
      if (!analytics) return;
      const { logEvent } = await import("firebase/analytics");
      logEvent(analytics, "page_view", {
        page_path: pathname,
        page_title: typeof document !== "undefined" ? document.title : undefined,
      });
    })();
  }, [pathname]);

  return null;
}
