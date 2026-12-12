import { site } from "../data/site";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Tags items={site.skills} />
    </Section>
  );
}
