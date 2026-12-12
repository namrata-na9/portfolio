export const THEMES = [
  { id: "void", label: "Void" },
  { id: "paper", label: "Paper" },
  { id: "nebula", label: "Nebula" },
] as const;

export type ThemeChoice = (typeof THEMES)[number]["id"] | "system";

// The inline script in index.html uses the same key, to set the theme before first paint.
const KEY = "theme";
const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

export function getSavedTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem(KEY);
    return THEMES.find((t) => t.id === saved)?.id ?? "system";
  } catch {
    return "system";
  }
}

export function applyTheme(choice: ThemeChoice) {
  document.documentElement.dataset.theme =
    choice === "system" ? (prefersLight.matches ? "paper" : "void") : choice;
}

export function saveTheme(choice: ThemeChoice) {
  applyTheme(choice);
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: the theme still applies for this visit.
  }
}
