import React from "react";
import { marquee } from "../data/profile";

function Row({ items, reverse }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-2">
      <ul className={`marquee-track gap-3 ${reverse ? "reverse" : ""}`}>
        {doubled.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="whitespace-nowrap rounded-full border border-line bg-surface/70 px-5 py-2 font-mono text-sm text-muted"
          >
            <span className="mr-2 text-brand2">▹</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechMarquee() {
  const half = Math.ceil(marquee.length / 2);
  return (
    <section aria-label="Technologies I work with" className="relative border-y border-line/60 bg-surface/30 py-6">
      <Row items={marquee} />
      <Row items={[...marquee.slice(half), ...marquee.slice(0, half)]} reverse />
    </section>
  );
}
