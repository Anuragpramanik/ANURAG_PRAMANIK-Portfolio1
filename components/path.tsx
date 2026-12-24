"use client";

import { certifications, education, extra, training } from "@/lib/data";
import { CardHover, Reveal, SectionHeading } from "@/components/reveal";

export function Path() {
  return (
    <section id="path" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading
        index="06"
        kicker="Path"
        title="Study, certificates, and the long practice of showing up."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="animated-border rounded-[1.6rem]" style={{ "--ab-radius": "1.6rem" } as React.CSSProperties}>
          <Reveal variant="cornerRight" className="rounded-[1.6rem] border border-line bg-card p-6 glass-card gloss">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Education
            </h3>
            <ol className="mt-5 space-y-5">
              {education.map((item, i) => (
                <Reveal key={item.school} delay={0.1 + i * 0.08} variant="fadeUp">
                  <li className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">{item.range}</p>
                    <p className="mt-1 font-medium text-ink">{item.program}</p>
                    <p className="text-sm text-muted">{item.school}</p>
                    <p className="mt-1 text-sm text-ink">{item.detail}</p>
                  </li>
                </Reveal>
              ))}
              <Reveal delay={0.1 + education.length * 0.08} variant="fadeUp">
                <li className="border-t border-line pt-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">{training.range}</p>
                  <p className="mt-1 font-medium text-ink">{training.program}</p>
                  <p className="text-sm text-muted">{training.school}</p>
                  <p className="mt-1 text-sm text-ink">{training.detail}</p>
                </li>
              </Reveal>
            </ol>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4">
          {certifications.map((item, i) => (
            <CardHover key={item.name}>
              <div className="animated-border rounded-[1.6rem]" style={{ "--ab-radius": "1.6rem" } as React.CSSProperties}>
                <Reveal delay={i * 0.12} variant="cornerRight">
                  <article className="rounded-[1.6rem] border border-line bg-card p-6 glass-card gloss">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-pine">
                      {item.issuer}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
                  </article>
                </Reveal>
              </div>
            </CardHover>
          ))}
          <Reveal variant="cornerRight" delay={certifications.length * 0.12}>
            <article className="rounded-[1.6rem] border border-line bg-paper p-6 glass-card gloss">
              {extra.map((item) => (
                <p key={item} className="text-sm leading-6 text-muted">
                  {item}
                </p>
              ))}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
