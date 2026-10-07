# Weha-Health-Website

The public marketing website for **Weha Health** — a voice-first, multilingual AI
companion and assistant for pregnancy and early motherhood. A PIIN Labs venture.

Weha Health website provides more information to the public concerning what, why
and for whom it serves, and links out to the Weha Health product.

## Features

- **Voice-first, multilingual messaging** — positions Weha as an AI companion you can
  talk to in English, Yorùbá, Akan, Pidgin or Amharic.
- **Animated hero with a live AI demo** — an interactive "Weha AI" card plus an
  immersive, fully mocked voice-session modal (no audio ever leaves the device).
- **How it works** — three expandable steps using accessible disclosure buttons.
- **Feature grid** — multilingual voice support, symptom triage, maternal tracking,
  privacy, 24/7 availability and evidence-informed guidance.
- **Mission / About** — explains the problem Weha solves, the company and its
  relationship to PIIN Labs.
- **Legal pages** — full [`Privacy Policy`](privacy.html) and
  [`Terms of Use`](terms.html) pages with a sticky in-page table of contents.
- **Conversion + newsletter** — MVP CTAs that open the deployed app, and a footer
  newsletter capture with inline validation and toast feedback.
- **Accessible & responsive** — skip link, focus-visible styles, ARIA-labelled
  controls, keyboard/Escape handling, reduced-motion support and mobile navigation.
- **SEO ready** — unique titles/descriptions, canonical URLs, Open Graph + Twitter
  cards, JSON-LD `Organization`/`WebSite` structured data, `robots.txt` and a
  `sitemap.xml`.

## Tech Stack

- **HTML5** — semantic, hand-written markup across three pages.
- **CSS3** — a single `style.css`: custom properties, flexbox/Grid, fluid
  `clamp()` typography, gradients and scroll-reveal animations. No framework.
- **JavaScript (vanilla ES6+)** — `script.js` for navigation, scroll reveal, the AI
  chat demo, the voice modal, toasts and form handling. No build step.
- **Lucide (self-hosted)** — `icons.js` bundles just the 25 Lucide v1.8.0 icons the
  site uses, so icon rendering never depends on a third-party CDN. It is ISC/MIT
  licensed; see the header of `icons.js` for details.
- **Google Fonts** — Manrope (display) + DM Sans (body).

### Design tokens (palette)

Every colour lives in `:root` in `style.css`. The palette is an African,
maternal earth set — ochre gold, laterite clay and a plum/berry maternal note
over deep forest greens — and every translucent tint is derived from a channel
triplet (`--gold-rgb`, `--clay-rgb`, …), so changing one value keeps the whole
theme in sync:

| Token family | Role |
| --- | --- |
| `--gold`, `--gold-100/200/600/700` | Primary accent (ochre). `--gold-700` is the text-safe shade for light surfaces. |
| `--clay`, `--clay-100`, `--clay-700` | Secondary accent (terracotta laterite). |
| `--plum-100`, `--plum-700` | Maternal accent used by the feature grid. |
| `--forest`, `--forest-700/900/950` | Dark surfaces, headings and gradient ramps. |
| `--leaf-300/500/600/700/800` | Health / "live" green (status dot and voice orb). |
| `--cream`, `--ivory`, `--white`, `--dark`, `--muted`, `--line` | Neutrals and warm ink. |

Feature-card icon tints are declarative — keyed off the `data-accent`
attribute in the markup, e.g.
`<article class="feature-card" data-accent="clay">`.

## Installation

No dependencies or build tooling are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Ibukun04-coder/Weha-Health-Website.git
   cd Weha-Health-Website
   ```

2. Open `index.html` in a browser, or serve the folder over HTTP:

   ```bash
   python -m http.server 8000
   # then visit http://localhost:8000
   ```

## Usage

- The site is a static folder — deploy it to any static host (GitHub Pages,
  Netlify, Vercel, Cloudflare Pages, or similar).
- Update the production domain in `index.html`, `privacy.html`, `terms.html`,
  `sitemap.xml` and `robots.txt` if it differs from `https://wehahealth.com`.
- Product CTAs currently read “coming soon..” — point them at the live app
  (and restore launch links) once it ships.
- Social handles in the footer (TikTok, Facebook, X, LinkedIn) and the contact
  email (`wehahealth@gmail.com`) are wired up in `index.html`. Brand logos are
  inline SVG because Lucide no longer ships social/brand icons; the email icon
  still uses Lucide's core `mail` icon.

## Licence

This project is [MIT](LICENSE) licensed.