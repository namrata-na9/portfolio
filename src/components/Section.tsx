import type { ReactNode } from "react";

type Props = { id: string; title: string; intro?: string; children: ReactNode };

/** A titled block on the home page. The id is what links like /#work jump to. */
export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} className="border-t border-line py-16 md:py-24">
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
          {intro && <p className="max-w-2xl text-lg text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
