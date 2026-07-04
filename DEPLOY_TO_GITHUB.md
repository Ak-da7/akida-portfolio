# Deploy AKIDA Portfolio To GitHub Pages

This project is ready to publish as a static GitHub Pages site.

## What To Upload

Use this folder as the repository root:

```text
dist-github/
```

It contains the deployable site, compressed web videos, and GitHub Pages workflow.

Do not upload the original folder's `public/assets/portfolio/videos/` directory. Those are source exports and are too large for GitHub.

## Recommended: GitHub Desktop

1. Open GitHub Desktop.
2. Choose `File > Add Local Repository`.
3. Select:

```text
/Users/akida/Documents/New project/dist-github
```

4. If GitHub Desktop asks to create a repository there, choose create.
5. Name it something like:

```text
akida-portfolio
```

6. Commit all files.
7. Click `Publish repository`.
8. On GitHub, open the repository `Settings > Pages`.
9. Under `Build and deployment`, choose `GitHub Actions`.
10. Wait for the workflow named `Deploy static portfolio to GitHub Pages`.

The site URL will look like:

```text
https://YOUR-GITHUB-USERNAME.github.io/akida-portfolio/
```

## If You Install Git Later

After installing Git or Xcode Command Line Tools, run from `dist-github/`:

```bash
git init -b main
git add .
git commit -m "Publish AKIDA portfolio"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/akida-portfolio.git
git push -u origin main
```

Then enable GitHub Pages with GitHub Actions in repository settings.

## Validation

The deploy folder already passed:

```bash
npm run build
```

All referenced assets exist and no referenced file exceeds GitHub's 100MB limit.
