# Wasif Hamid — Portfolio + Blog

This repo is the source for [shitdroid.github.io](https://shitdroid.github.io/). It has two parts:

- **Portfolio** at the site root: plain HTML, CSS, and JavaScript. No framework, no build step.
- **Blog** at `/blog/`: a Hugo site (theme `hugo-blog-awesome`) in this same repo. It links back to the portfolio from its menu.

## Run locally

```bash
scripts/build-local.sh          # build portfolio + blog into ./public-local (same layout as CI; git-ignored)
scripts/build-local.sh serve    # build, then serve on http://localhost:8000
```

Needs Hugo extended (the workflow pins 0.137.1) and `git submodule update --init` for the theme. The blog is at `http://localhost:8000/blog/`.

Opening `index.html` directly also works for the portfolio, but the blog links will not.

## Deploy

Pushing to `main` runs `.github/workflows/hugo.yaml`. It builds the blog into `public/blog/`, copies the portfolio files into `public/`, checks internal links with lychee (offline, so external sites cannot break the build), and deploys `public/` to GitHub Pages.

## Visitor analytics

The portfolio and blog share the `siteCode` in `assets/analytics.js` and send visits only from `https://shitdroid.github.io`. The [GoatCounter dashboard](https://shitdroid.goatcounter.com/) shows `/` for the portfolio and `/blog/` and its subpaths for the blog. Clear `siteCode` to disable tracking.

## Writing a post

`hugo new posts/my-post/index.md`, then set `tags` and optionally `series` in the front matter. Posts and pages with `draft: true` are omitted from the published build. Run `hugo server -D` to preview drafts. The portfolio's "Writing" section loads the three newest posts from `/blog/posts/index.json`, so it updates itself. The cards in `index.html` are only a fallback.

## Project visuals

The project blocks show CSS mockups until you add real images. Put `roundtable.webp`, `monopoly-tracker.webp` and `ai-test-taker.webp` (or `.png` / `.jpg`) in `assets/projects/` and they replace the mockups automatically. See `assets/projects/README.md`.

## Theme

Both sites share one `theme` key in `localStorage` (same origin), so the choice carries across. With no saved choice they follow the system setting.

## Files

- `index.html` — portfolio content and structure
- `styles.css` — portfolio styles and color themes
- `script.js` — theme toggle, mobile menu, screenshots, latest posts, reveal on scroll
- `robots.txt`, `sitemap.xml` — portfolio SEO files (the blog generates its own sitemap)
- `scripts/build-local.sh` — local build and serve
- `layouts/`, `static/`, `assets/sass/` — blog overrides of the theme (post meta, taxonomies, JSON feed, social image)
- `assets/favicon.svg` — favicon
- `assets/avatar.jpg` — blog author avatar and the portfolio's social-preview image
- `assets/Wasif_Hamid_CV.pdf` — CV download
- `assets/projects/` — project screenshots (see Project visuals)
- `hugo.toml`, `content/`, `themes/` — Hugo blog source and theme
- `.github/workflows/hugo.yaml` — builds and deploys both parts

## Design notes

- **Colors:** the theme follows the system setting until the visitor picks one. Light uses a cream background, navy text, orange as the main accent, with cobalt blue and gold details. A header button switches to a dark navy version and saves the choice (see Theme above).
- **Type:** one system font (Inter if installed, otherwise the system UI font) for the whole page. No web fonts are downloaded.
- **Motion:** small reveal-on-scroll effect, card hover, and a status dot pulse. Turned off for visitors who ask for reduced motion.
