// Runs after `vite build`. Turns the empty SPA shell into a fully rendered static page
// so search engines, AI tools and ATS crawlers can read everything without running JS.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "build");
const ssrDir = path.join(root, "build-ssr");

const ssr = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { render, profile, experience, caseStudy, highlights, projects, skillGroups, learning, certifications, education, SITE_URL } = ssr;

// 1. Pre-rendered HTML + structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.summary,
    email: `mailto:${profile.email}`,
    telephone: profile.phone.replace(/\s/g, ""),
    image: `${SITE_URL}${profile.photo}`,
    url: `${SITE_URL}/`,
    address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Brilworks" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "LJ Institute of Engineering and Technology, LJ University" },
    sameAs: Object.values(profile.socials),
    knowsAbout: skillGroups.flatMap((g) => g.items),
    hasCredential: certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      recognizedBy: { "@type": "Organization", name: c.issuer },
      url: `${SITE_URL}${c.file}`,
    })),
  },
};

const indexPath = path.join(outDir, "index.html");
const html = fs
  .readFileSync(indexPath, "utf8")
  .replace("<!--app-html-->", render())
  .replace("<!--json-ld-->", `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`);
fs.writeFileSync(indexPath, html);

// 2. Plain-text profile for AI assistants (https://llmstxt.org)
const lines = [
  `# ${profile.name} – ${profile.role}`,
  "",
  `> ${profile.summary}`,
  "",
  `- Location: ${profile.location}`,
  `- Email: ${profile.email}`,
  `- Phone: ${profile.phone}`,
  `- LinkedIn: ${profile.socials.linkedin}`,
  `- GitHub: ${profile.socials.github}`,
  `- Resume (PDF): ${SITE_URL}${profile.resume}`,
  "",
  "## Experience",
  ...experience.flatMap((j) => [
    "",
    `### ${j.title}, ${j.company} (${j.period}, ${j.location})`,
    ...(j.client ? [j.client] : []),
    ...j.points.map((p) => `- ${p}`),
  ]),
  "",
  `## Featured work: ${caseStudy.title}`,
  caseStudy.intro,
  `Problem: ${caseStudy.problem}`,
  ...caseStudy.results.map((r) => `- ${r}`),
  "",
  "## Highlights",
  ...highlights.map((h) => `- ${h.title}: ${h.text}`),
  "",
  "## Projects",
  ...projects.flatMap((p) => [`- ${p.title} (${p.stack.join(", ")}): ${p.description} ${p.points.join(" ")} ${p.link}`]),
  "",
  "## Skills",
  ...skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`),
  `- ${learning}`,
  "",
  "## Education",
  ...education.map((e) => `- ${e.degree}, ${e.school} (${e.period}) – ${e.score}`),
  "",
  "## Certifications",
  ...certifications.map((c) => `- ${c.title} – ${c.issuer} (${c.platform}): ${SITE_URL}${c.file}`),
  "",
];
fs.writeFileSync(path.join(outDir, "llms.txt"), lines.join("\n"));

// 3. robots.txt + sitemap.xml
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(outDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc><lastmod>${today}</lastmod></url>\n  <url><loc>${SITE_URL}/llms.txt</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("Pre-rendered build/index.html, llms.txt, robots.txt, sitemap.xml");
