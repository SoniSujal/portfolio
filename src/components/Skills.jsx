import React from "react";
import { FiCode, FiLayers, FiDatabase, FiCloud, FiTool, FiCpu, FiBookOpen } from "react-icons/fi";
import { skillGroups, learning } from "../data/profile";
import SectionHeader from "./SectionHeader";

const icons = [FiCode, FiLayers, FiDatabase, FiCloud, FiTool, FiCpu];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHeader eyebrow="Skills" title="My toolkit" sub="What I use every day to build, ship and debug backend systems." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article key={g.title} className="reveal card spotlight card-hover p-6" style={{ "--d": `${(i % 3) * 100}ms` }}>
                <h3 className="flex items-center gap-3 font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand/20 to-brand2/20 text-brand2">
                    <Icon />
                  </span>
                  {g.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="chip transition-colors hover:border-brand2/60 hover:text-brand2">{s}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="reveal mt-6 flex items-center gap-2 text-sm text-muted">
          <FiBookOpen className="text-accent" /> {learning}
        </p>
      </div>
    </section>
  );
}
