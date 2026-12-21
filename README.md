# Wasif Hamid — Portfolio + Blog

This repo is the source for [shitdroid.github.io](https://shitdroid.github.io/). It has two parts:

- **Portfolio** at the site root: plain HTML, CSS, and JavaScript. No framework, no build step.
- **Blog** at `/blog/`: a Hugo site (theme `hugo-blog-awesome`) in this same repo. It links back to the portfolio from its menu.

## Run locally

Serve the repo root for the portfolio, and build the blog into a `blog/` folder next to it. One simple way, using a temporary folder:

```bash
# 1. Build the blog into /tmp/site/blog
hugo --destination /tmp/site/blog --baseURL http://localhost:8000/blog/ --minify

# 2. Copy the portfolio files next to it
cp index.html styles.css script.js /tmp/site/
mkdir -p /tmp/site/assets/projects && cp assets/favicon.svg /tmp/site/assets/

# 3. Serve
python -m http.server 8000 --directory /tmp/site
```

Then open `http://localhost:8000`. The blog is at `http://localhost:8000/blog/`.

You can also just open `index.html` in a browser. But the blog links will not work that way.

## Deploy

Pushing to `main` runs `.github/workflows/hugo.yaml`. It builds the blog into `public/blog/`, copies the portfolio files into `public/`, and deploys `public/` to GitHub Pages.

## Project visuals

The project blocks still use CSS mockups, not real screenshots. We need to swap them in a later patch.

## Files

- `index.html` — portfolio content and structure
- `styles.css` — portfolio styles and color themes
- `script.js` — theme toggle, mobile menu, reveal on scroll
- `assets/favicon.svg` — favicon
- `assets/Wasif_Hamid_CV.pdf` — CV download
- `assets/projects/` — project screenshots will be placed here
- `hugo.toml`, `content/`, `themes/` — Hugo blog source and theme
- `.github/workflows/hugo.yaml` — builds and deploys both parts

## Design notes

- **Colors:** light is the default theme. It uses a cream background, navy text, orange as the main accent, with cobalt blue and gold details. A header button switches to a dark navy version and saves the choice in local storage.
- **Type:** one system font (Inter if installed, otherwise the system UI font) for the whole page. No web fonts are downloaded.
- **Motion:** small reveal-on-scroll effect, card hover, and a status dot pulse. Turned off for visitors who ask for reduced motion.
