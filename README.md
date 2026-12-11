# JSON-Driven Personal Portfolio Website

Author: Arnold Christian O. Calamba

Repository: https://github.com/AC-Calamba/Calamba_ArnoldChristian_JSONProject_AIBR1

Live Site: https://ac-calamba.github.io/Calamba_ArnoldChristian_JSONProject_AIBR1/

## Description

A static personal portfolio website built with HTML5, CSS3, and vanilla JavaScript. All portfolio content is stored in a single JSON file, which is loaded and rendered dynamically in the browser. No frameworks, libraries, or build tools are used in the portfolio itself.

## Technologies

- HTML5 (semantic structure)
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6+, fetch, async/await, DOM manipulation)
- JSON
- Git and GitHub Pages

## Features

1. JSON-driven rendering: every section is generated from data/portfolio.json.
2. Loading state: an accessible spinner is shown while data is retrieved.
3. Error state: a user-readable error message with a Retry button if loading fails.
4. Mobile menu: accessible hamburger toggle with aria-expanded, Escape to close, and focus management.
5. Dark and light theme toggle: persisted in localStorage, defaults to system preference.
6. Project technology filter: filter projects by tech, with a live status announcement.
7. Back-to-top button: appears after scrolling, respects reduced-motion preferences.
8. Scroll-spy navigation: the active section is highlighted with aria-current.
9. Responsive layout: works on mobile, tablet, and desktop with no horizontal scrolling.
10. Accessible by default: visible focus styles, WCAG AA contrast, descriptive alt text, and real button and link elements.

## How it works

1. js/script.js calls fetch on data/portfolio.json.
2. It checks response.ok before parsing, so a 404 surfaces as a readable error instead of a parse crash.
3. It parses with response.json() inside a try/catch block.
4. renderPortfolio(data) dispatches to per-section renderers.
5. Each repeating collection is rendered with .map() or .forEach(). Adding a project, skill, education record, or social link requires editing only data/portfolio.json.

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

  screenshots/desktop1.png

  screenshots/mobile1.png

  screenshots/desktop1light.png

  screenshots/mobile1light.png

  screenshots/desktop2.png

  screenshots/mobile2.png

  screenshots/desktop2light.png

  screenshots/mobile2light.png

  screenshots/desktop3.png

  screenshots/mobile3.png

  screenshots/desktop3light.png

  screenshots/mobile3light.png

  screenshots/desktop4.png

  screenshots/mobile4.png

  screenshots/desktop4light.png

  screenshots/mobile4light.png

  screenshots/desktop5.png

  screenshots/mobile5.png

  screenshots/desktop5light.png

  screenshots/mobile5light.png

  screenshots/desktop6.png

  screenshots/mobile6.png
  
  screenshots/desktop6light.png

  screenshots/mobile6light.png

## Adding a new project (live data test)

Add one object to the projects array in data/portfolio.json with the following fields: title, description, image, imageAlt, technologies, and link. Save the file, hard-refresh the page, and the new card appears automatically. No HTML or JavaScript changes are needed.

## Screenshots

Desktop view and mobile view screenshots are stored in the screenshots folder and captured from the deployed website.

## Running locally

Because the site uses fetch, it must be served over HTTP rather than opened directly as a file. Run the following command in the project folder:

python -m http.server 8000

Then visit http://localhost:8000/ in the browser.

## Deployment

The site is hosted on GitHub Pages from the main branch, root folder.