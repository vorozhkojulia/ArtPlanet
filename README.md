# ArtPlanet — Kreativität für jedes Alter

A single-page landing site for the ArtPlanet creative workshop studio (Berlin). Static site, no build step: plain HTML/CSS/JS.

## Project structure

```
DIY Courses/
├── index.html      — page markup
├── styles.css       — all styles
├── script.js        — all logic (i18n, slider, courses, calendar, form, animations)
├── immages/         — all site images (logo, banner, course photos, about section)
└── README.md
```

All image paths in `index.html`, `styles.css`, and `script.js` point to `immages/...` — the `immages` folder itself contains only images, no code.

## Running locally

The site is static, so any http server from the `DIY Courses` root will do:

```bash
python -m http.server 5599
```

then open `http://localhost:5599`.

Opening `index.html` directly via `file://` also works for the layout, but serving it through a server is closer to how it will behave on hosting.

## Main sections

- **Header / topbar** — logo, social links, menu with scroll-spy, language switch (DE / UK).
- **Banner** — carousel with 4 course highlights (Petrykivka painting, chenille wire, 3D embroidery, 3D cards).
- **Kurse** — course cards filtered by tabs (all / adults / kids) with a detail modal.
- **Kalender** — upcoming master-class calendar, also filterable by the same audience tabs; hovering a date shows a popup with photo/description.
- **Über mich** — the "about Julia" block with a decorative splash + photo animation (photo zooms on hover); social icons under the Contact Me button.
- **Kontakt** — contact form (no backend, client-side validation/message only).
- **Footer** — contact links (email, Telegram, WhatsApp).

## Multilingual support

All interface text (aside from user-entered form content) is driven by the `I18N` dictionary in `script.js` (`de` / `uk`). Language is switched via the flag buttons in the topbar.

## Note on `immages/`

Besides the images actually used on the site, the folder also holds source/draft files (`.psd`, `Screenshot*.png`, `ref.png`, etc.) — these aren't wired into the site, they're leftover design working files.
