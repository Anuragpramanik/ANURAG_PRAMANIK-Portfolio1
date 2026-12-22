"use client";

import { ticker } from "@/lib/data";

export function Ticker() {
  const items = [...ticker, ...ticker];

  return (
    <div className="mt-12 overflow-hidden border-y border-line py-4">
      <div className="ticker-track gap-8 pr-8">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-mono text-xs uppercase tracking-[0.18em] text-muted"
          >
            {item}
            <span className="ml-8 text-accent">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
