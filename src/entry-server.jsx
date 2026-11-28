import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { profile, experience, caseStudy, highlights, projects, skillGroups, learning, certifications, education, SITE_URL } from "./data/profile";

export function render() {
  return renderToString(<App />);
}
