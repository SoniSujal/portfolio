import React from "react";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";
import { experience } from "../data/profile";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="experience" className="section bg-surface/30">
      <div className="container-page">
        <SectionHeader eyebrow="Experience" title="Where I've been building" />
        <div className="relative">
          <div className="timeline-line absolute bottom-0 left-[19px] top-2 w-0.5 bg-gradient-to-b from-brand via-brand2 to-transparent sm:left-[23px]" aria-hidden="true" />
          <ol className="space-y-10">
            {experience.map((job, i) => (
              <li key={job.title} className="relative pl-14 sm:pl-16">
                <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-brand2 shadow-lg shadow-brand/20 sm:h-12 sm:w-12">
                  <FiBriefcase />
                </span>
                <article className="reveal card spotlight p-6 sm:p-8" style={{ "--d": `${i * 120}ms` }}>
                  <header className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold">
                        {job.title} <span className="text-muted">·</span> <span className="gradient-text">{job.company}</span>
                      </h3>
                      {job.client && <p className="mt-1 text-sm text-muted">{job.client}</p>}
                    </div>
                    <div className="flex flex-col items-start gap-1 text-sm text-muted sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                        <FiCalendar /> {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <FiMapPin /> {job.location}
                      </span>
                    </div>
                  </header>
                  <ul className="mt-5 space-y-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand to-brand2" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.tags.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
