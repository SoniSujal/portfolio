import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiAward, FiExternalLink } from "react-icons/fi";
import { certifications } from "../data/profile";
import SectionHeader from "./SectionHeader";

export default function Certifications() {
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState(0);

  const step = useCallback((dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    const w = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  }, []);

  // Auto-slide every 3.5s, paused on hover / focus.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => step(1), 3500);
    return () => clearInterval(t);
  }, [paused, step]);

  const onScroll = () => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    setPage(Math.round(el.scrollLeft / (card.getBoundingClientRect().width + 20)));
  };

  return (
    <section id="certifications" className="section bg-surface/30">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader eyebrow="Certifications" title="Always learning" />
          <div className="reveal mb-12 flex gap-2">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous certificate">
              <FiChevronLeft />
            </button>
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next certificate">
              <FiChevronRight />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          onScroll={onScroll}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="slider reveal -mx-4 flex gap-5 overflow-x-auto px-4 pb-4"
          aria-label="Certificates"
        >
          {certifications.map((c) => (
            <li key={c.title} className="w-[85%] shrink-0 sm:w-[45%] lg:w-[31%]">
              <article className="card spotlight card-hover flex h-full flex-col p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/25 to-brand/20 text-2xl text-accent">
                  <FiAward />
                </span>
                <h3 className="mt-5 font-bold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">
                  {c.issuer} <span className="text-brand2">· {c.platform}</span>
                </p>
                <a
                  href={c.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand2 hover:underline"
                >
                  View certificate <FiExternalLink />
                </a>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
          {certifications.map((c, i) => (
            <span
              key={c.title}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === page ? "w-8 bg-brand2" : "w-1.5 bg-line"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
