import React from "react";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-10">
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name} · {profile.role} · {profile.location}
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LeetCode"><SiLeetcode /></a>
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email"><FiMail /></a>
          <a href="#top" className="icon-btn !text-brand2" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
