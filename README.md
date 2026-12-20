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

You can also just open `index.html` in a browser. The blog links will not work that way.

## Deploy

Pushing to `main` runs `.github/workflows/hugo.yaml`. It builds the blog into `public/blog/`, copies the portfolio files into `public/`, and deploys `public/` to GitHub Pages.

The GitHub Pages source must be set to **GitHub Actions** (Settings → Pages).

## Replace the project visuals with screenshots

The project blocks still use CSS mockups, not real screenshots. To swap them:

1. Put image files in `assets/projects/`.
2. In `index.html`, find the matching `.project-visual` block.
3. Replace the mockup markup inside it with an image, for example:

```html
<img class="project-screenshot" src="assets/projects/roundtable-host.png" alt="Roundtable host lobby screen">
```

Add this CSS:

```css
.project-screenshot {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 340px;
  object-fit: contain;
  padding: 48px 24px 40px;
}
```

The workflow copies new images from `assets/projects/` to the live site on the next push.

## Update your details

- **My CV:** the site links to `assets/Wasif_Hamid_CV.pdf` from the hero and the contact section. I rebuilt this file from the CV text I sent, so it uses the site colors. I can replace it with my own PDF under the same filename if I want my original layout. The workflow copies all `assets/*.pdf` files to the live site.
- **My LinkedIn:** the URL I sent is now linked from the portfolio contact section, the rebuilt CV, and the blog's social icons.
- **My blog avatar:** `assets/avatar.jpg` is the old robot image used in the blog header. I can replace it with a photo or logo if I want.

## Files

- `index.html` — portfolio content and structure
- `styles.css` — portfolio styles and color themes
- `script.js` — theme toggle, mobile menu, reveal on scroll
- `assets/favicon.svg` — favicon
- `assets/Wasif_Hamid_CV.pdf` — CV download
- `assets/projects/` — place project screenshots here
- `hugo.toml`, `content/`, `themes/` — Hugo blog source and theme
- `.github/workflows/hugo.yaml` — builds and deploys both parts

## Design notes

- **Colors:** light is the default theme. It uses a cream background, navy text, orange as the main accent, with cobalt blue and gold details. A header button switches to a dark navy version and saves the choice in local storage.
- **Type:** one system font (Inter if installed, otherwise the system UI font) for the whole page. No web fonts are downloaded. No mixed fonts for emphasis.
- **Motion:** small reveal-on-scroll effect, card hover, and a status dot pulse. Turned off for visitors who ask for reduced motion.
- **My blog identity:** my blog is now titled "Wasif Hamid's Blog". I rewrote the About page. The posts are unchanged.
