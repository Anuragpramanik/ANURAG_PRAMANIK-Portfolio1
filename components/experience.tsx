"use client";

import { experience } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/reveal";

export function Experience() {
  return (
    <section id="work" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading
        index="02"
        kicker="Experience"
        title="Radiant Digital Solutions"
        lede={`${experience.role} · ${experience.location} · ${experience.range}`}
      />

      <div className="animated-border mt-10 rounded-[1.6rem]" style={{ "--ab-radius": "1.6rem" } as React.CSSProperties}>
        <Reveal variant="zoomIn" className="overflow-hidden rounded-[1.6rem] border border-line bg-card glass-card gloss">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.7fr_1.3fr]">
            <Reveal variant="fadeLeft" delay={0.1}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-pine">
                Past role
              </p>
              <p className="mt-3 font-display text-4xl leading-none text-ink">Dec 2023</p>
              <p className="mt-2 text-sm text-muted">Present · {experience.location}</p>
            </Reveal>
            <ol className="space-y-5 border-l border-line pl-6">
              {experience.points.map((point, i) => (
                <Reveal key={point} delay={0.1 + i * 0.06} variant="fadeRight">
                  <li className="relative text-base leading-7 text-ink">
                    <span className="absolute -left-[29px] top-2.5 h-2.5 w-2.5 rounded-full bg-accent" />
                    {point}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
