"use client";

import { profile, strengths } from "@/lib/data";
import { CardHover, Reveal, SectionHeading } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20" style={{ perspective: "1200px" }}>
      <SectionHeading
        index="01"
        kicker="About"
        title="Interfaces, APIs, and the next layer of the craft."
        lede="Enterprise UI during the day. AI engineering after hours, with the same care for how a product actually behaves."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="animated-border rounded-[1.6rem]" style={{ "--ab-radius": "1.6rem" } as React.CSSProperties}>
          <Reveal variant="fadeLeft" className="rounded-[1.6rem] border border-line bg-card p-6 sm:p-8 glass-card gloss" style={{ transformStyle: "preserve-3d" }}>
            <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
              {profile.summary}
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted">
              The recent work sits in React and Angular frontends, NestJS services, and MySQL, often split into micro-frontends so a team can ship one module without waiting on the rest. The current study is prompt engineering for development: how to steer models, keep workflows honest, and build software that uses an LLM without losing the product underneath it.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-3">
          {strengths.map((item, i) => (
            <CardHover key={item.title} style={{ transformStyle: "preserve-3d" }}>
              <Reveal delay={i * 0.08} variant="fadeRight">
                <article className="rounded-3xl border border-line bg-paper px-5 py-4 glass-card gloss holo-border" style={{ transformStyle: "preserve-3d" }}>
                  <h3 className="font-medium text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
                </article>
              </Reveal>
            </CardHover>
          ))}
        </div>
      </div>
    </section>
  );
}
