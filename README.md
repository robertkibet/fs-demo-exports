# Consent Pro / Woodland demo

Plain **HTML + CSS** site with shared header/footer partials. No template language — only HTML files and a tiny Node build script.

## Structure

```
partials/          Shared pieces (header, footer, head, scripts, …)
pages/             Full pages that pull partials in
css/ js/ images/   Static assets
build.mjs          Resolves includes → writes _site/
_site/             Build output (deployed to Vercel)
```

### Shared includes

In any page:

```html
<!-- include: partials/header.html -->
<!-- include: partials/footer.html -->
```

Edit `partials/header.html` or `partials/footer.html` once; rebuild and every page updates.

## Commands

```bash
npm run build    # → _site/
npm run dev      # build + local server on :8080
```

No `npm install` required for the build (zero dependencies). Node 18+ only.

## Deploy to Vercel

1. Push the repo and import in [Vercel](https://vercel.com/new).
2. Build command: `npm run build`
3. Output directory: `_site`

Or: `npx vercel`

## Routes

| URL             | Source page            |
|-----------------|------------------------|
| `/`             | `pages/index.html`     |
| `/gallery/`     | `pages/gallery.html`   |
| `/contact-us/`  | `pages/contact-us.html`|
| `/404.html`     | `pages/404.html`       |
