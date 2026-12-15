import { useEffect, useState } from "react";
import { THEMES, applyTheme, getSavedTheme, saveTheme, type ThemeChoice } from "../theme";

const OPTIONS: readonly { id: ThemeChoice; label: string }[] = [
  // { id: "system", label: "System" },
  ...THEMES,
];

export function ThemeSwitcher() {
  const [theme, setTheme] = useState(getSavedTheme);

  // While on "System", follow the OS if it switches between light and dark.
  // useEffect(() => {
  //   // if (theme !== "void") return;
  //   const media = window.matchMedia("(prefers-color-scheme: light)");
  //   const update = () => applyTheme("void");
  //   media.addEventListener("change", update);
  //   return () => media.removeEventListener("change", update);
  // }, [theme]);

  return (
    <div role="group" aria-label="Theme" className="flex w-fit gap-1 rounded-lg border border-line p-1">
      {OPTIONS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={theme === id}
          onClick={() => {
            saveTheme(id);
            setTheme(id);
          }}
          className={`min-h-11 cursor-pointer rounded-md px-3 font-mono text-xs ${
            theme === id ? "bg-accent text-on-accent" : "text-muted hover:text-fg"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
