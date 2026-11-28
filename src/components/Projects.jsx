import React from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/profile";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className="section bg-surface/30">
      <div className="container-page">
        <SectionHeader eyebrow="Projects" title="Things I've built on my own" />

        <article className="reveal card spotlight card-hover grid gap-8 overflow-hidden p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="chip !border-accent/40 !text-accent">Featured project</span>
            <h3 className="mt-4 text-2xl font-extrabold">{featured.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{featured.description}</p>
            <ul className="mt-5 space-y-2">
              {featured.points.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand2" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <a href={featured.link} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
              <FiGithub /> View on GitHub
            </a>
          </div>
          {/* Simple visual of the app flow */}
          <div className="relative grid place-items-center rounded-2xl border border-line bg-gradient-to-br from-brand/10 via-transparent to-brand2/10 p-6" aria-hidden="true">
            <div className="w-full max-w-xs space-y-3">
              {["Farmer lists crop", "Buyer searches (fuzzy)", "Secure order (JWT)"].map((s, i) => (
                <div
                  key={s}
                  className="animate-bob flex items-center gap-3 rounded-xl border border-line bg-surface/90 px-4 py-3 text-sm font-medium shadow-lg"
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand2 font-mono text-xs text-white">
                    {i + 1}
                  </span>
                  {s}
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {featured.stack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <article key={p.title} className="reveal card spotlight card-hover flex flex-col p-6" style={{ "--d": `${i * 120}ms` }}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="icon-btn shrink-0" aria-label={`${p.title} on GitHub`}>
                  <FiArrowUpRight />
                </a>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {p.stack.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
