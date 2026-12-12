import { useState } from "react";
import AlienGame from "./AlienGame";

// [left %, top %, size px, opacity]
const STARS = [
  [5, 8, 2, 0.5], [15, 85, 1, 0.4], [25, 20, 1, 0.6], [31, 94, 2, 0.35],
  [42, 6, 1, 0.5], [55, 92, 1, 0.45], [66, 13, 2, 0.4], [78, 87, 1, 0.55],
  [89, 25, 1, 0.5], [95, 62, 2, 0.35], [8, 52, 1, 0.4], [92, 8, 1, 0.45],
] as const;

/** The galaxy picture, with the alien game drawn on a transparent canvas on top of it. */
export function Galaxy() {
  const [playing, setPlaying] = useState(false);
  const [best, setBest] = useState<number | null>(null); // null until the first game ends
  const [lastWon, setLastWon] = useState(false);

  // Only uses state setters, which never change, so the game can keep the first copy of this.
  const endGame = (score: number, won: boolean) => {
    setBest((b) => Math.max(b ?? 0, score));
    setLastWon(won);
    setPlaying(false);
  };

  const caption = playing
    ? "click aliens to clear them · 3 crashes and it's over"
    : lastWon
      ? `you sealed the void · best ${best}`
      : best !== null
      ? `best ${best} · still not a good idea`
      : "warning: contents may escape";

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      <div aria-hidden="true" className="absolute inset-0">
        {STARS.map(([left, top, size, opacity]) => (
          <span
            key={`${left}-${top}`}
            className="absolute rounded-full bg-fg"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity }}
          />
        ))}
        <div className="galaxy-halo" />
        <div className="galaxy-arms" />
        <div className="galaxy-core" />
      </div>
      {!playing && (
        <div className="absolute inset-0 grid place-items-center">
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="h-12 cursor-pointer rounded-full border border-alien bg-ink px-6 font-semibold hover:bg-surface"
          >
            Do not click me
          </button>
        </div>
      )}
      <p aria-live="polite" className="absolute inset-x-0 bottom-0 text-center font-mono text-xs text-muted">
        {caption}
      </p>
      {playing && <AlienGame onGameOver={endGame} />}
    </div>
  );
}
