"use client";

import LinearProgress from "@mui/material/LinearProgress";
import { learning } from "@/lib/data";
import { CardHover, Reveal, SectionHeading } from "@/components/reveal";

export function Learning() {
  return (
    <section id="now" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      <SectionHeading
        index="05"
        kicker="Now"
        title="AI engineering is the course in motion."
        lede={learning.note}
      />

      <div className="animated-border mt-10 rounded-[1.6rem]" style={{ "--ab-radius": "1.6rem" } as React.CSSProperties}>
        <Reveal variant="zoomIn" className="overflow-hidden rounded-[1.6rem] border border-line bg-card glass-card gloss">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal variant="fadeLeft" delay={0.15}>
              <p className="inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-pine">
                <span className="relative flex h-2 w-2">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-pine" />
                  <span className="relative h-2 w-2 rounded-full bg-pine" />
                </span>
                {learning.status}
              </p>
              <h3 className="mt-4 font-display text-4xl leading-none text-ink sm:text-5xl">
                {learning.title}
              </h3>
              <p className="mt-3 text-base text-muted">
                {learning.program}
                <span className="block">{learning.provider}</span>
              </p>
              <p className="mt-4 text-sm text-muted">{learning.track}</p>
              <LinearProgress
                aria-label="Course in progress"
                className="!mt-6 !h-1.5 !rounded-full !bg-paper"
                color="secondary"
              />
            </Reveal>

            <div>
              <Reveal variant="fadeRight" delay={0.2}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Studying now
                </p>
                <ul className="mt-4 space-y-3">
                  {learning.focus.map((item, i) => (
                    <CardHover key={item}>
                      <Reveal delay={0.22 + i * 0.07} variant="fadeRight">
                        <li className="rounded-2xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-ink glass-card gloss">
                          {item}
                        </li>
                      </Reveal>
                    </CardHover>
                  ))}
                </ul>
              </Reveal>

              <Reveal variant="fadeUp" delay={0.35} className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Upcoming
                </p>
                {learning.upcoming.length === 0 ? (
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Room is open here for the next module, lab, or certificate. Add each one in lib/data.ts as the days land.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {learning.upcoming.map((item) => (
                      <li key={item.title} className="rounded-2xl border border-dashed border-line px-4 py-3">
                        <p className="font-medium text-ink">{item.title}</p>
                        <p className="mt-1 text-sm text-muted">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
