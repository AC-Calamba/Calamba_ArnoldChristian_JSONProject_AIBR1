# JSON-Driven Personal Portfolio Website

**Author:** Arnold Christian O. Calamba
**Repository:** https://github.com/AC-Calamba/lastname-firstname-portfolio
**Live site:** https://ac-calamba.github.io/lastname-firstname-portfolio/

## Description

A static personal portfolio website built with HTML5, CSS3, and vanilla JavaScript.
All portfolio content — profile, about, skills, education, projects, and contact
links — is stored in a single JSON file (`data/portfolio.json`) and rendered
dynamically in the browser. No frameworks, libraries, or build tools are used
in the portfolio itself.

## Technologies

- HTML5 (semantic structure)
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6+, `fetch`, async/await, DOM manipulation)
- JSON
- Git and GitHub Pages

## Features

1. **JSON-driven rendering** — every section is generated from `data/portfolio.json`.
2. **Loading state** — an accessible spinner is shown while data is retrieved.
3. **Error state** — a user-readable error message with a Retry button if loading fails.
4. **Mobile menu** — accessible hamburger toggle with `aria-expanded`, Escape to close, and focus management.
5. **Dark / light theme toggle** — persisted in `localStorage`, defaults to system preference.
6. **Project technology filter** — filter projects by tech, with a live status announcement.
7. **Back-to-top button** — appears after scrolling, respects reduced-motion preferences.
8. **Scroll-spy navigation** — the active section is highlighted with `aria-current`.
9. **Responsive layout** — works on mobile, tablet, and desktop with no horizontal scrolling.
10. **Accessible by default** — visible focus styles, WCAG AA contrast, descriptive alt text, real `<button>`/`<a>` elements.

## How it works

1. `js/script.js` calls `fetch('data/portfolio.json')`.
2. It checks `response.ok` before parsing (so a 404 surfaces as a readable error rather than a parse crash).
3. It parses with `response.json()` inside a `try/catch`.
4. `renderPortfolio(data)` dispatches to per-section renderers.
5. Each repeating collection is rendered with `.map()` / `.forEach()` — so **adding a project, skill, education record, or social link requires editing only `data/portfolio.json`**.

## Project structure
index.html
README.md
  data/portfolio.json
  css/style.css
  js/script.js
  images/profile.jpg
  images/project1.png
  images/project2.jpg
  images/project3.png
  screenshots/desktop.png
  screenshots/mobile.png

  
## Adding a new project (live data test)

Add one object to the `projects` array in `data/portfolio.json`:

```json
{
  "title": "New Project",
  "description": "What it does and what you learned.",
  "image": "images/project1.png",
  "imageAlt": "Description of the screenshot",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "link": "https://github.com/AC-Calamba/repo"
}