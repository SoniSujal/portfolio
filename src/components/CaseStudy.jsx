import React from "react";
import { FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import { caseStudy, highlights } from "../data/profile";
import SectionHeader from "./SectionHeader";

export default function CaseStudy() {
  return (
    <section id="work" className="section overflow-hidden">
      <div className="blob right-[-15%] top-[10%] h-96 w-96 bg-brand opacity-20" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeader eyebrow={caseStudy.eyebrow} title={caseStudy.title} sub={caseStudy.intro} />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal from-left card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-bold text-accent">
              <FiAlertTriangle /> The problem
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{caseStudy.problem}</p>
            <h3 className="mt-8 flex items-center gap-2 font-bold text-emerald-500">
              <FiCheckCircle /> The result
            </h3>
            <ul className="mt-3 space-y-2">
              {caseStudy.results.map((r) => (
                <li key={r} className="flex gap-2 text-muted">
                  <FiCheckCircle className="mt-1 shrink-0 text-emerald-500" /> {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal from-right card p-6 sm:p-8">
            <h3 className="font-bold">How the greedy engine works</h3>
            <p className="mt-1 text-sm text-muted">Replaced the OptaPlanner solver with four fast, predictable steps.</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {caseStudy.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="pop group relative rounded-xl border border-line bg-elevated/50 p-5 transition-colors hover:border-brand2/60"
                  style={{ "--d": `${200 + i * 130}ms` }}
                >
                  <span className="font-mono text-xs text-brand2">0{i + 1}</span>
                  <p className="mt-1 font-display text-lg font-bold">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-brand2 opacity-0 shadow-[0_0_12px_rgb(var(--brand2))] transition-opacity group-hover:opacity-100" />
                </li>
              ))}
            </ol>
            <pre className="mt-6 overflow-x-auto rounded-xl border border-line bg-bg/80 p-4 font-mono text-xs leading-relaxed text-muted" aria-label="Pseudo code">
{`pairs.sortByScoreDesc();
for (pair : pairs) {
  slot = binarySearchFreeOverlap(pair);
  if (slot != null && !booked.contains(pair, slot))
    schedule(pair, slot);   // O(1) conflict check
}`}
            </pre>
          </div>
        </div>

        <h3 className="reveal mt-16 text-xl font-bold">More highlights</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <article key={h.title} className="reveal card spotlight card-hover p-5" style={{ "--d": `${i * 100}ms` }}>
              <span className="chip !text-brand2">{h.tag}</span>
              <h4 className="mt-4 font-display font-bold">{h.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
