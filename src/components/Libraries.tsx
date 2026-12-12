import { libraries } from "../data/libraries";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Libraries() {
  return (
    <Section id="libraries" title="Three libraries, one site" intro="I'm building each one from scratch to learn how it works.">
      <div className="grid gap-6 md:grid-cols-3">
        {libraries.map(({ name, description, tags }) => (
          <article key={name} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7">
            <p className="font-mono text-xs text-accent">in progress</p>
            <h3 className="font-display text-2xl font-bold">{name}</h3>
            <p className="flex-1 leading-relaxed text-muted">{description}</p>
            <Tags items={tags} />
          </article>
        ))}
      </div>
    </Section>
  );
}
