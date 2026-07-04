# AKIDA Portfolio

Static portfolio website ready for GitHub Pages.

## Local Check

```bash
npm run build
```

## Video Exports

Original video files are intentionally excluded from GitHub because several are larger than GitHub's file limit. The site uses the compressed files in:

```text
public/assets/portfolio/videos-web/
public/assets/portfolio/art-design-slides/muqam/media-web/
```

To regenerate web videos after changing source footage:

```bash
bash scripts/compress-videos.sh
```

## Deploy

Push this repository to GitHub on the `main` branch. The included GitHub Actions workflow publishes the static site to GitHub Pages.
