# Sujal Soni – Portfolio

Personal portfolio: https://sujalsoni-portfolio.netlify.app

Built with React 18, Vite and Tailwind CSS. The page is **pre-rendered to static HTML at build time**, so
search engines, AI assistants and ATS crawlers can read the full content without running JavaScript.

## Edit content

All text (experience, projects, skills, certificates, education) lives in `src/data/profile.js`.
Change it there and the page, the JSON-LD profile and `/llms.txt` all update on the next build.

To update the resume, replace `public/Sujal_Soni_Resume.pdf`.

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into ./build (pre-rendered)
npm run preview   # serve the production build at http://localhost:4173
```

## Deploy (Netlify)

`netlify.toml` sets the build command (`npm run build`) and publish folder (`build`).
The contact form uses Netlify Forms: turn on form detection in Netlify → Site configuration → Forms.
