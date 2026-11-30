# Online CV & portfolio template

A one-page personal website for developers, designers and other job seekers. All content lives in one file, and the same page prints as a clean, one-page **A4 CV in PDF**.

**Live demo:** https://danilo3110.github.io/cv-portfolio-template/
**PDF version:** [docs/sample-cv.pdf](docs/sample-cv.pdf) · preview in the browser with [`?print`](https://danilo3110.github.io/cv-portfolio-template/?print)

![Website screenshot](docs/screenshot-desktop.png)

| Mobile | Printed CV (A4) |
|---|---|
| <img src="docs/screenshot-mobile.png" alt="Mobile screenshot" width="280"> | <img src="docs/screenshot-print.png" alt="Printed CV" width="420"> |

## Features

- Sections: intro with key stats, About, Experience (timeline with calculated durations), Skills, Education & certificates, Languages, Projects and Contact.
- **"Download CV" button** opens the print dialog. Print styles turn the page into a two-column A4 CV without navigation or buttons. The PDF contains real, selectable text, so applicant tracking systems can read it.
- **`?print` preview** shows exactly how the PDF will look, without opening the print dialog.
- **Light and dark theme** and four accent colors (the demo lets visitors try them; turn the picker off for a real site). The PDF is always light.
- **Contact form** with validation (sent through Netlify Forms when hosted on Netlify) and a copy-email button.
- **SEO:** title, description, Open Graph and schema.org `Person` data are written into `index.html` at build time from the same content file.
- Responsive, accessible (skip link, focus styles, ARIA labels, `prefers-reduced-motion`) and with no external images.

## Make it yours

1. Edit `src/content.js`: name, contact, experience (dates as `'2023-03'`, `end: null` for the current job), skills, projects and so on.
2. Choose `theme.accent` (`indigo`, `teal`, `rose` or `amber`) and set `showThemePicker: false`.
3. Optional photo: put it in `public/` and set `photo: '/photo.jpg'`. Without a photo the initials are shown.
4. Update `meta.siteUrl` and `public/favicon.svg`.
5. Open `/?print` and check that the CV fits on one page.

## Tech stack

React 19 · Vite · SCSS · lucide-react · Vitest

## Getting started

Requires Node.js 24 or newer (see `engines` in `package.json`).

```bash
npm install
npm run dev        # http://127.0.0.1:5184
npm test           # unit tests
npm run build      # production build in dist/
```

On Windows you can also double-click `start.cmd`.

## Deployment

- **GitHub Pages:** `npm run deploy` builds the site for the `/cv-portfolio-template/` path and publishes it to the `gh-pages` branch. The contact form runs in demo mode there.
- **Netlify:** `netlify.toml` is included; the contact form is submitted through Netlify Forms.

## Notes

The person, companies and projects in this demo are fictional.

## License

No license has been specified. © 2026 Danilo Lukić, all rights reserved.
