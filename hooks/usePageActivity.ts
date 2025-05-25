"use client";

import { useState, useEffect } from "react";

export default function usePageActivity() {
  // 1. ── helper to know where we are ────────────────────────────────────────────
  const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";

  // 2. ── initial state is calculated only in the browser ───────────────────────
  const [isVisible, setVisible] = useState(
    () => isBrowser && document.visibilityState === "visible"
  );
  const [isFocused, setFocused] = useState(
    () => isBrowser && document.hasFocus()
  );

  // 3. ── side-effects run only in the browser ──────────────────────────────────
  useEffect(() => {
    if (!isBrowser) return;                         // <-- bail out on the server

    const update = () => {
      setVisible(document.visibilityState === "visible");
      setFocused(document.hasFocus());
    };

    // set the correct values right after hydration
    update();

    document.addEventListener("visibilitychange", update);
    window.addEventListener("focus", update);
    window.addEventListener("blur",  update);

    return () => {
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("focus", update);
      window.removeEventListener("blur",  update);
    };
  }, [isBrowser]);   // ← keep ESLint happy

  return { isVisible, isFocused };
}
