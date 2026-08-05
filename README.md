# Consent Pro / Woodland demo

Static multi-page site (Webflow export) restructured with **shared header & footer** via [Eleventy](https://www.11ty.dev/), ready for **Vercel**.

## Structure

```
src/
  _includes/     # Shared partials: head, navbar, footer, consent, scripts
  _layouts/      # base.njk (main pages), utility.njk (404 / 401)
  index.njk      # Home — page body only
  gallery.njk
  contact-us.njk
  404.njk
  401.njk
css/ js/ images/ fonts/   # Static assets (passthrough to build output)
_site/                    # Build output (deployed)
```

Edit **navbar**, **footer**, **head**, or **scripts** once in `src/_includes/` and every page picks it up on the next build.

## Local development

```bash
npm install
npm run dev        # http://localhost:8080
```

```bash
npm run build      # writes to _site/
```

## Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel will use `npm run build` and publish `_site` (see `vercel.json`).
4. Deploy — no extra framework settings required.

Or from the CLI:

```bash
npx vercel
```

## Routes

| Path            | Page        |
|-----------------|-------------|
| `/`             | Home        |
| `/gallery/`     | Gallery     |
| `/contact-us/`  | Contact     |
| `/404.html`     | Not found   |

## Notes

- Asset and nav links use root-absolute paths (`/css/...`, `/gallery/`) so pretty URLs work on every page.
- Footer section anchors on non-home pages point at `/#section-id`.
- Consent Pro + GTM scripts live in the shared `head` partial.
