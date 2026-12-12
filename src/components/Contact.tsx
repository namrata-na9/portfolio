import { site } from "../data/site";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Let's build something.">
      <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
        {site.links.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <a href={href} className="text-accent underline underline-offset-4">
                {label}
              </a>
            ) : (
              <span className="text-muted">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
