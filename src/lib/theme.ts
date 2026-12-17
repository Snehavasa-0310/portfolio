import { useEffect, useSyncExternalStore } from "react";
import { barColor, THEME_KEY, type Theme } from "./theme-script";

// The theme lives on <html data-theme>. No attribute means dark, the default.
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function toggleTheme() {
  const next = read() === "dark" ? "light" : "dark";
  if (next === "light") document.documentElement.dataset.theme = next;
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

function subscribe(onChange: () => void) {
  const watcher = new MutationObserver(onChange);
  watcher.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => watcher.disconnect();
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "dark");
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", barColor[theme]);
  }, [theme]);
  return theme;
}
