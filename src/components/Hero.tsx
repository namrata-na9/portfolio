import { Link } from "react-router";
import { site } from "../data/site";
import { Galaxy } from "./Galaxy";
import { Typewriter } from "./Typewriter";

const HEADLINE = [
  { text: "I build the tools " },
  { text: "behind", className: "text-accent" },
  { text: " the interface." },
];

export function Hero() {
  return (
    <section className="container-page grid items-center gap-12 py-16 lg:min-h-[760px] lg:grid-cols-[1fr_480px]">
      <div className="flex flex-col gap-7">
        <h1 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
          <Typewriter segments={HEADLINE} />
        </h1>
        {/* <p className="max-w-xl text-lg leading-relaxed text-muted">
          I'm {site.name}, a {site.role}. I'm building my own game engine, text editor and in-browser AI, and using
          them on this site.
        </p> */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/#work"
            className="flex h-12 items-center rounded-lg bg-accent px-6 font-semibold text-on-accent hover:opacity-90"
          >
            See what I'm building
          </Link>
          <Link
            to="/#contact"
            className="flex h-12 items-center rounded-lg border border-line px-6 font-medium hover:border-muted"
          >
            Get in touch
          </Link>
        </div>
      </div>
      <Galaxy />
    </section>
  );
}
