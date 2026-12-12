import { useState, type ReactNode } from "react";
import { Section } from "./Section";

const MODES = {
  main: {
    button: "Run on main thread",
    caption: "The model competes with the page. Clicks wait, games stutter and typing lags.",
  },
  worker: {
    button: "Run in a Web Worker",
    caption: "The model runs on its own thread, so the page stays responsive.",
  },
};

type Mode = keyof typeof MODES;

const BAR = "flex items-center overflow-hidden rounded px-3 whitespace-nowrap";

/** A diagram for now. It can run a real model once the AI package exists. */
export function Lab() {
  const [mode, setMode] = useState<Mode>("main");

  return (
    <Section id="lab" title="Why the AI lives in a Web Worker" intro="The same model, run in two places.">
      <div className="flex w-fit flex-wrap gap-1 rounded-xl border border-line p-1">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-11 cursor-pointer rounded-lg px-4 text-sm font-medium ${
              mode === m ? "bg-accent text-on-accent" : "text-muted hover:text-fg"
            }`}
          >
            {MODES[m].button}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 font-mono text-xs">
        <Track label="main thread">
          {mode === "main" ? (
            <>
              <div className="w-[16%] rounded bg-accent" />
              <div className={`${BAR} w-[68%] bg-alien text-on-accent`}>model running: page frozen</div>
              <div className="w-[16%] rounded bg-accent" />
            </>
          ) : (
            <div className={`${BAR} w-full bg-accent text-on-accent`}>page keeps responding</div>
          )}
        </Track>
        <Track label="web worker">
          {mode === "worker" && <div className={`${BAR} ml-[16%] w-[68%] bg-fg text-ink`}>model running</div>}
        </Track>
        <p aria-live="polite" className="font-sans text-base text-muted">
          {MODES[mode].caption}
        </p>
      </div>
    </Section>
  );
}

function Track({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[120px_1fr] md:items-center">
      <span className="text-muted">{label}</span>
      <div className="flex h-11 gap-1 rounded-lg bg-ink p-1">{children}</div>
    </div>
  );
}
