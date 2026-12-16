# juliewang2.github.io

Bilingual (EN / FR) personal website built with [Astro](https://astro.build) and deployed to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

- UI text: `src/i18n/en.json` and `src/i18n/fr.json` (same keys in both)
- Pages: `src/pages/[lang]/` generates `/en/...` and `/fr/...`
- Design tokens: `src/styles/global.css`
- Deploy: `.github/workflows/deploy.yml` runs on every push to `main`
