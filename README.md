# PuntoUno website

Multi-page Spanish-language website for the PuntoUno personal loan app.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production checks

```bash
npm run lint
npm run build
npm run preview
npm run test:visual
```

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml`. The workflow exports the site with the `/PTU` base path and deploys the `out/` directory to GitHub Pages.

Expected public URL: `https://jeff010726.github.io/PTU/`

Before a public launch, replace the provisional store links and complete the legal entity, support email, privacy contact, and applicable registration details in `lib/site.ts` and the legal pages.
