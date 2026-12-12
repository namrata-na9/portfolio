import { useEffect, useRef, useState } from "react";

// ---------- Settings: change these to tune the game ----------
const SIZE = 480; // canvas units (the "graph paper")
const C = SIZE / 2; // centre of the black hole
const R = 14; // alien radius
const LIVES = 3;
const CRASH_PENALTY = 10;
const POINTS_PER_SECOND = 2.5;

// How many aliens escape: 3 at the start, growing exponentially to 50.
const FIRST_WAVE = 3;
const TOTAL_ALIENS = 50;
const SECONDS_TO_ALL_ESCAPED = 45;
const GROWTH = Math.log(TOTAL_ALIENS / FIRST_WAVE) / SECONDS_TO_ALL_ESCAPED;

// Speed, in pixels per second. Everything gets faster over time.
const BASE_SPEED = 60;
const SPEED_UP_PER_SECOND = 0.03; // +3% of the base speed every second...
const MAX_SPEED_UP = 2.5; // ...up to 2.5× as fast

const PULL = 0.35; // how strongly the black hole pulls aliens back
const SAFE_TIME = 0.6; // seconds an alien can't crash after escaping or crashing
const COLLAPSE_TIME = 0.8; // seconds for the "pulled back in" animation

type Alien = { x: number; y: number; vx: number; vy: number; safe: number; flash: number };

type Props = { onGameOver: (score: number, won: boolean) => void };

export default function AlienGame({ onGameOver }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Only these are shown by React. Everything else lives inside the effect.
  const [lives, setLives] = useState(LIVES);
  const [points, setPoints] = useState(0);
  const [escaped, setEscaped] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Sharp drawing on high-resolution screens: more real pixels, same 480 × 480 units.
    const dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);

    // ---------- STATE ----------
    const aliens: Alien[] = [];
    let time = 0; // seconds since the game started
    let released = 0; // how many aliens have escaped so far
    let livesLeft = LIVES;
    let score = 0; // kept as a decimal, shown rounded down
    let ended = 0; // 0 = playing, otherwise seconds since the game ended
    let won = false;
    let frameId = 0;
    let last = performance.now();

    const speedUp = () => Math.min(MAX_SPEED_UP, 1 + SPEED_UP_PER_SECOND * time);

    const release = (angle = Math.random() * Math.PI * 2) => {
      const speed = BASE_SPEED * speedUp() * (1 + Math.random() * 0.5);
      aliens.push({
        x: C + Math.cos(angle) * 40,
        y: C + Math.sin(angle) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        safe: SAFE_TIME,
        flash: 0,
      });
      released += 1;
    };

    // The first wave, spread evenly around the black hole so they don't crash straight away.
    const start = Math.random() * Math.PI * 2;
    for (let i = 0; i < FIRST_WAVE; i++) release(start + (i * Math.PI * 2) / FIRST_WAVE);
    setEscaped(released);

    // ---------- INPUT: click an alien to remove it ----------
    const onPointerDown = (e: PointerEvent) => {
      if (ended) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (SIZE / rect.width);
      const y = (e.clientY - rect.top) * (SIZE / rect.height);
      const hit = aliens.findLastIndex((a) => Math.hypot(a.x - x, a.y - y) <= R + 8);
      if (hit !== -1) aliens.splice(hit, 1);
    };
    canvas.addEventListener("pointerdown", onPointerDown);

    // ---------- UPDATE ----------
    const update = (dt: number) => {
      if (ended) {
        ended += dt;
        for (const a of aliens) {
          a.x += (C - a.x) * Math.min(1, dt * 8); // slide back into the black hole
          a.y += (C - a.y) * Math.min(1, dt * 8);
        }
        if (ended >= COLLAPSE_TIME) onGameOver(Math.floor(score), won);
        return;
      }

      time += dt;

      // Exponential growth: the total escaped should be 3 × e^(GROWTH × time), up to 50.
      const target = Math.min(TOTAL_ALIENS, Math.floor(FIRST_WAVE * Math.exp(GROWTH * time)));
      if (released < target) {
        while (released < target) release();
        setEscaped(released);
      }

      const minSpeed = BASE_SPEED * 0.8 * speedUp();
      const maxSpeed = BASE_SPEED * 2 * speedUp();

      for (const a of aliens) {
        // The black hole pulls each alien back towards the centre.
        a.vx += (C - a.x) * PULL * dt;
        a.vy += (C - a.y) * PULL * dt;

        // Keep the speed within today's limits, without changing direction.
        const speed = Math.hypot(a.vx, a.vy) || 1;
        const limited = Math.min(maxSpeed, Math.max(minSpeed, speed));
        a.vx = (a.vx / speed) * limited;
        a.vy = (a.vy / speed) * limited;

        a.x += a.vx * dt;
        a.y += a.vy * dt;

        // Bounce off the walls.
        if (a.x > SIZE - R) a.vx = -Math.abs(a.vx);
        if (a.x < R) a.vx = Math.abs(a.vx);
        if (a.y > SIZE - R) a.vy = -Math.abs(a.vy);
        if (a.y < R) a.vy = Math.abs(a.vy);

        a.safe = Math.max(0, a.safe - dt);
        a.flash = Math.max(0, a.flash - dt);
      }

      // Crashes: check every pair of aliens once.
      for (const [i, a] of aliens.entries()) {
        for (const b of aliens.slice(i + 1)) {
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist >= R * 2 || a.safe > 0 || b.safe > 0) continue;

          livesLeft -= 1;
          score = Math.max(0, score - CRASH_PENALTY);
          setLives(livesLeft);

          // Swap their speeds so they bounce off each other, then push them apart.
          [a.vx, b.vx] = [b.vx, a.vx];
          [a.vy, b.vy] = [b.vy, a.vy];
          const push = (R * 2 - dist) / 2;
          a.x -= (dx / dist) * push;
          a.y -= (dy / dist) * push;
          b.x += (dx / dist) * push;
          b.y += (dy / dist) * push;
          a.safe = b.safe = a.flash = b.flash = SAFE_TIME;
        }
      }

      score += POINTS_PER_SECOND * dt;
      setPoints(Math.floor(score)); // React skips the re-render if the number is the same

      if (livesLeft <= 0) {
        ended = 0.0001; // lost: 3 crashes
      } else if (released === TOTAL_ALIENS && aliens.length === 0) {
        won = true; // all 50 escaped and you cleared every one
        ended = 0.0001;
      }
    };

    // ---------- DRAW ----------
    const drawAlien = (a: Alien, body: string, eyes: string, scale: number) => {
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.scale(scale, scale);

      ctx.strokeStyle = body; // antennae
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-5, -9);
      ctx.lineTo(-8, -15);
      ctx.moveTo(5, -9);
      ctx.lineTo(8, -15);
      ctx.stroke();

      ctx.fillStyle = body; // head
      ctx.beginPath();
      ctx.ellipse(0, 1, 11, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = eyes; // eyes
      ctx.beginPath();
      ctx.ellipse(-4.5, 0, 3, 4.2, 0, 0, Math.PI * 2);
      ctx.ellipse(4.5, 0, 3, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = eyes; // smile
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-3, 7);
      ctx.quadraticCurveTo(0, 9, 3, 7);
      ctx.stroke();

      ctx.restore();
    };

    const draw = () => {
      // Canvas can't use Tailwind classes, so read the theme's colours from CSS.
      const css = getComputedStyle(canvas);
      const body = css.getPropertyValue("--color-alien");
      const ink = css.getPropertyValue("--color-ink");
      const fg = css.getPropertyValue("--color-fg");
      const scale = ended ? Math.max(0, 1 - ended / COLLAPSE_TIME) : 1;

      ctx.clearRect(0, 0, SIZE, SIZE);
      for (const a of aliens) {
        const blink = a.flash > 0 && Math.floor(a.flash * 10) % 2 === 0;
        drawAlien(a, blink ? fg : body, ink, scale);
      }
    };

    // ---------- LOOP ----------
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      update(dt);
      draw();
      if (ended < COLLAPSE_TIME) frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
    // onGameOver is only called when the game ends, so a new copy of it mustn't restart the game.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 size-full touch-none" />
      <div className="absolute top-0 left-0 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-ink px-3 py-2 font-mono text-xs text-muted">
        <span role="img" aria-label={`${lives} of ${LIVES} lives left`} className="flex gap-1.5">
          {Array.from({ length: LIVES }, (_, i) => (
            <span key={i} className={`size-2.5 rounded-full ${i < lives ? "bg-alien" : "bg-line"}`} />
          ))}
        </span>
        <span>
          points <span className="text-fg">{points}</span>
        </span>
        <span>
          escaped <span className="text-fg">{escaped}</span>/{TOTAL_ALIENS}
        </span>
      </div>
    </>
  );
}
