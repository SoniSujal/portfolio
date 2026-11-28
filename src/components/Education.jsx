import React from "react";
import { FiBookOpen } from "react-icons/fi";
import { education } from "../data/profile";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-page">
        <SectionHeader eyebrow="Education" title="Academic background" />
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((e, i) => (
            <article
              key={e.degree}
              className={`reveal card spotlight card-hover p-6 ${i === 0 ? "md:border-brand/50" : ""}`}
              style={{ "--d": `${i * 120}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand/20 to-brand2/20 text-brand2">
                  <FiBookOpen />
                </span>
                <span className="font-mono text-xs text-muted">{e.period}</span>
              </div>
              <h3 className="mt-5 font-bold">{e.degree}</h3>
              <p className="mt-1 text-sm text-muted">{e.school}</p>
              <p className="mt-4 font-display text-xl font-extrabold gradient-text">{e.score}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
