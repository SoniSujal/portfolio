import React from "react";
import { FiServer, FiZap, FiShield } from "react-icons/fi";
import { profile, focusAreas } from "../data/profile";
import SectionHeader from "./SectionHeader";

const icons = { server: FiServer, bolt: FiZap, shield: FiShield };

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeader eyebrow="About me" title="Backend developer who cares about speed and reliability" />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal from-left space-y-5 text-lg leading-relaxed text-muted">
            <p>{profile.summary}</p>
            <p>
              Most of my day is spent on a large Java codebase that serves web, mobile and white-label event apps. I enjoy the
              part of the job where something is slow or broken in production, and I get to find out exactly why, fix it, and
              make sure it stays fixed.
            </p>
          </div>
          <div className="grid gap-4">
            {focusAreas.map((f, i) => {
              const Icon = icons[f.icon];
              return (
                <article key={f.title} className="reveal from-right card spotlight card-hover flex gap-4 p-5" style={{ "--d": `${i * 120}ms` }}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand/20 to-brand2/20 text-xl text-brand2">
                    <Icon />
                  </span>
                  <div>
                    <h3 className="font-bold">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
