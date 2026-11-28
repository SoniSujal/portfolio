import React, { useState } from "react";
import { FiMoon, FiSun, FiMenu, FiX, FiDownload } from "react-icons/fi";
import { nav, profile } from "../data/profile";
import { useActiveSection, useScrollState } from "../hooks/useEffects";

const ids = nav.map((n) => n.id);

function toggleTheme() {
  const d = document.documentElement;
  const dark = d.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {
    /* storage blocked: theme just won't persist */
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const { progress, scrolled } = useScrollState();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line/70 bg-bg/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div
        className="absolute left-0 top-0 h-0.5 bg-gradient-to-r from-brand to-brand2"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2 font-display text-lg font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand2 text-sm text-white shadow-lg shadow-brand/30 transition-transform group-hover:rotate-6">
            SS
          </span>
          <span>Sujal Soni</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === n.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {n.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand to-brand2 transition-transform duration-300 ${
                    active === n.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className="icon-btn" aria-label="Switch light or dark theme">
            <FiSun className="hidden dark:block" />
            <FiMoon className="block dark:hidden" />
          </button>
          <a href={profile.resume} download className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            <FiDownload /> Resume
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <FiMenu />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-72 flex-col border-l border-line bg-surface p-6 shadow-2xl transition-transform duration-500 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile menu"
      >
        <button type="button" className="icon-btn self-end" onClick={() => setOpen(false)} aria-label="Close menu">
          <FiX />
        </button>
        <ul className="mt-6 space-y-1">
          {nav.map((n, i) => (
            <li
              key={n.id}
              className="transition-all duration-500"
              style={{
                transitionDelay: open ? `${100 + i * 50}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateX(20px)",
              }}
            >
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${
                  active === n.id ? "bg-elevated text-ink" : "text-muted"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resume} download className="btn-primary mt-auto">
          <FiDownload /> Download resume
        </a>
      </aside>
    </header>
  );
}
