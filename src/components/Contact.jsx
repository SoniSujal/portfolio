import React, { useState } from "react";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheck } from "react-icons/fi";
import { profile } from "../data/profile";
import SectionHeader from "./SectionHeader";

const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join("&");

const empty = { name: "", email: "", message: "" };

// Web3Forms emails every message to the inbox linked to this key (free plan).
// The key is public by design: it can only send mail to that one inbox.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Sends the message by email (Web3Forms) and keeps a copy in Netlify Forms.
  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.target.elements["bot-field"]?.value) return; // spam bot filled the hidden field
    setStatus("sending");
    try {
      if (!WEB3FORMS_KEY) throw new Error("VITE__WEB3FORMS_KEY is not set");
      const mail = fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: "Portfolio contact form",
          replyto: form.email,
          ...form,
        }),
      }).then((r) => r.json());

      const backup = fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...form }),
      }).catch(() => null);

      const [result] = await Promise.all([mail, backup]);
      if (!result?.success) throw new Error(result?.message || "send failed");
      setStatus("sent");
      setForm(empty);
    } catch (err) {
      setStatus("error");
    }
  };

  const links = [
    { Icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { Icon: FiPhone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { Icon: FiLinkedin, label: "LinkedIn", value: "linkedin.com/in/sujal-soni", href: profile.socials.linkedin },
    { Icon: FiGithub, label: "GitHub", value: "github.com/SoniSujal", href: profile.socials.github },
  ];

  const input =
    "mt-2 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/60 transition focus:border-brand2 focus:outline-none focus:ring-2 focus:ring-brand2/30";

  return (
    <section id="contact" className="section overflow-hidden bg-surface/30">
      <div className="blob bottom-[-20%] left-[-10%] h-96 w-96 bg-brand2 opacity-20" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeader
          eyebrow="Contact"
          title="Let's work together"
          sub="Hiring for a backend role, or want to talk about Java, Spring Boot or performance work? Send me a message."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <ul className="space-y-3">
            {links.map(({ Icon, label, value, href }, i) => (
              <li key={label} className="reveal from-left" style={{ "--d": `${i * 90}ms` }}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="card spotlight card-hover group flex items-center gap-4 p-4"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand2 text-lg text-white transition-transform group-hover:scale-110">
                    <Icon />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">{label}</span>
                    <span className="font-semibold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={onSubmit}
            className="reveal from-right card p-6 sm:p-8"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Leave this empty: <input name="bot-field" />
              </label>
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input name="name" required value={form.name} onChange={onChange} className={input} placeholder="Your name" autoComplete="name" />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input type="email" name="email" required value={form.email} onChange={onChange} className={input} placeholder="you@company.com" autoComplete="email" />
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium">
              Message
              <textarea name="message" required rows="5" value={form.message} onChange={onChange} className={input} placeholder="Tell me about the role or project" />
            </label>
            <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60">
              {status === "sent" ? <FiCheck /> : <FiSend />}
              {status === "sending" ? "Sending…" : status === "sent" ? "Message sent, thank you!" : "Send message"}
            </button>
            <p className="mt-3 min-h-[1.25rem] text-center text-sm" role="status">
              {status === "error" && (
                <span className="text-red-500">
                  Could not send right now. Please email me at {profile.email}.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}