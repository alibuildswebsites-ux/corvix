"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener("corvix-theme-change", callback);
  return () => window.removeEventListener("corvix-theme-change", callback);
}

export default function ThemeToggle({ mobile = false, buttonRef }: { mobile?: boolean; buttonRef?: RefObject<HTMLButtonElement | null> }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const stored = window.localStorage.getItem("corvix-theme");
    const initial: Theme = stored === "dark" || stored === "light" ? stored : "dark";
    document.documentElement.dataset.theme = initial;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = initial === "dark" ? "#111311" : "#ffffff";
    window.dispatchEvent(new Event("corvix-theme-change"));
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = next === "dark" ? "#111311" : "#ffffff";
    window.localStorage.setItem("corvix-theme", next);
    window.dispatchEvent(new Event("corvix-theme-change"));
  }

  return (
    <button
      type="button"
      ref={buttonRef}
      className={`theme-toggle${mobile ? " theme-toggle-mobile" : ""}`}
      onClick={toggleTheme}
      aria-label={`${theme === "dark" ? "Dark" : "Light"} theme selected`}
      aria-pressed={theme === "dark"}
    >
      <span key={theme} className="theme-toggle-icon" aria-hidden="true">
        {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
      </span>
      <span className={mobile ? "mobile-theme-label" : "sr-only"}>{theme === "light" ? "Light theme selected" : "Dark theme selected"}</span>
    </button>
  );
}
