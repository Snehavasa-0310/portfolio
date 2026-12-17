"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const next = useTheme() === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  const Icon = next === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-ink/10"
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
