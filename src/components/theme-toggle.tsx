"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeTheme } from "@/lib/theme";

const LABEL = {
  light: "Switch to blueprint theme",
  dark: "Switch to drafting paper theme",
} as const;

/* Which icon shows is decided in CSS (the dark variant), so it is right before
   hydration. The label needs the theme, so it starts generic on the server. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => null);

  return (
    <button
      type="button"
      aria-label={theme ? LABEL[theme] : "Switch colour theme"}
      onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}
      className="needs-js icon-button *:col-start-1 *:row-start-1 *:transition-[opacity,rotate,scale] *:duration-(--duration-base) *:ease-out"
    >
      <Sun
        aria-hidden="true"
        size={20}
        className="dark:scale-60 dark:-rotate-60 dark:opacity-0"
      />
      <Moon
        aria-hidden="true"
        size={20}
        className="scale-60 -rotate-60 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
