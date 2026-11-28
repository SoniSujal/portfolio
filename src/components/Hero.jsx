import React, { useEffect, useState } from "react";
import { FiArrowRight, FiDownload, FiMapPin, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";
import { profile, stats } from "../data/profile";
import CountUp from "./CountUp";

function RotatingRoles() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  const prev = (i - 1 + profile.roles.length) % profile.roles.length;
  return (
    <span className="roles" aria-hidden="true">
      {profile.roles.map((r, idx) => (
        <span key={r} className={idx === i ? "active gradient-text" : idx === prev ? "leaving" : ""}>
          {r}
        </span>
      ))}
    </span>
  );
}

const floating = [
  { Icon: FaJava, label: "Java 21", cls: "-left-6 top-10 sm:-left-10", color: "text-orange-500", delay: "0s" },
  { Icon: SiSpringboot, label: "Spring Boot", cls: "-right-4 top-20 sm:-right-10", color: "text-green-500", delay: "1.2s" },
  { Icon: SiMysql, label: "MySQL", cls: "-left-4 bottom-16 sm:-left-12", color: "text-sky-500", delay: "2.1s" },
  { Icon: FaAws, label: "AWS", cls: "-right-2 bottom-6 sm:-right-8", color: "text-amber-500", delay: "0.6s" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="blob left-[-10%] top-[-5%] h-96 w-96 bg-brand" aria-hidden="true" />
      <div className="blob right-[-8%] top-[20%] h-80 w-80 bg-brand2" style={{ animationDelay: "-5s" }} aria-hidden="true" />

      <div className="container-page relative grid items-center gap-14 pb-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="reveal chip gap-2 !py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.openTo}
          </p>

          <h1 className="reveal mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl" style={{ "--d": "100ms" }}>
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
            <span className="mt-3 block text-2xl font-bold text-muted sm:text-3xl">
              <span className="sr-only">{profile.role}. </span>
              <RotatingRoles />
            </span>
          </h1>

          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ "--d": "200ms" }}>
            {profile.headline}
          </p>

          <p className="reveal mt-4 flex items-center gap-2 text-sm text-muted" style={{ "--d": "250ms" }}>
            <FiMapPin className="text-brand2" /> {profile.location}
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3" style={{ "--d": "300ms" }}>
            <a href="#work" className="btn-primary group">
              See my work <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <FiDownload /> Download resume
            </a>
          </div>

          <div className="reveal mt-8 flex gap-3" style={{ "--d": "380ms" }}>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LeetCode">
              <SiLeetcode />
            </a>
            <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>

        <div className="reveal zoom relative mx-auto w-64 sm:w-80" style={{ "--d": "200ms" }}>
          <div className="animate-spin-slow absolute -inset-3 rounded-[2.2rem] bg-[conic-gradient(from_0deg,rgb(var(--brand)),rgb(var(--brand2)),transparent_60%,rgb(var(--brand)))] opacity-80 blur-[2px]" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-bg bg-surface">
            <img
              src={profile.photo}
              alt="Portrait of Sujal Soni, backend developer"
              width="640"
              height="825"
              className="aspect-[4/5] w-full object-cover object-top"
              fetchpriority="high"
            />
          </div>
          {floating.map(({ Icon, label, cls, color, delay }) => (
            <span
              key={label}
              className={`animate-bob absolute ${cls} flex items-center gap-2 rounded-xl border border-line bg-surface/90 px-3 py-2 text-xs font-semibold shadow-xl backdrop-blur`}
              style={{ animationDelay: delay }}
            >
              <Icon className={`text-base ${color}`} /> {label}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="container-page relative pb-6">
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="reveal card spotlight card-hover flex flex-col p-5" style={{ "--d": `${i * 90}ms` }}>
              <dt className="order-2 mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
              <dd className="order-1 font-display text-3xl font-extrabold sm:text-4xl">
                {s.prefix && <span className="text-brand2">{s.prefix}</span>}
                <CountUp value={s.value} decimals={s.decimals} compact={s.compact} />
                <span className="text-brand2">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
