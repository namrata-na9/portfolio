import { jobs, projects } from "../data/work";
import { Section } from "./Section";

export function Work() {
  return (
    <Section id="work" title="Selected work">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map(({ title, summary, stack, year, href, images }) => (
          <article key={title} className="flex flex-col gap-4">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex aspect-16/10 justify-center gap-3 overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent"
            >
              {images.length === 1 ? (
                <img src={images[0]!.src} alt={images[0]!.alt} loading="lazy" className="size-full object-cover object-top" />
              ) : (
                images.map(({ src, alt }) => (
                  <img key={src} src={src} alt={alt} loading="lazy" className="mt-6 w-[28%] self-start rounded-t-xl shadow-lg" />
                ))
              )}
            </a>
            <p className="flex justify-between gap-4 font-mono text-xs text-muted">
              <span>{stack}</span>
              <span>{year}</span>
            </p>
            <h3 className="font-display text-2xl font-bold">
              <a href={href} target="_blank" rel="noreferrer" className="hover:text-accent">
                {title} <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p className="text-muted">{summary}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="font-display text-2xl font-bold">Experience</h3>
        <ul className="border-t border-line">
          {jobs.map(({ company, location, roles }) => (
            <li key={company} className="grid gap-6 border-b border-line py-8 md:grid-cols-[14rem_1fr]">
              <div>
                <p className="font-display text-xl font-bold">{company}</p>
                <p className="font-mono text-xs text-muted">{location}</p>
              </div>
              <ol className="flex flex-col gap-8">
                {roles.map(({ title, period, highlights }) => (
                  <li key={title} className="flex flex-col gap-3">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-medium">{title}</span>
                      <span className="font-mono text-sm text-muted">{period}</span>
                    </p>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-muted marker:text-accent">
                      {highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
