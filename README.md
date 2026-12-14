# Tomáš Pieružek — portfolio

Minimal cyberpunk portfolio in React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide. No photos or external image assets. Google Fonts load remotely with system fallbacks.

## Run locally

Install Node.js 22 LTS (or a newer supported LTS version), then open the project folder in a terminal:

```sh
npm install
npm run dev
```

Open the local address printed by Vite (normally http://localhost:5173).

```sh
npm run typecheck
npm run build
npm run preview
```

## Edit content

Edit `src/data/content.ts`. Replace both project placeholders with your real projects, add repository/live URLs if available, and change unknown statistics from `null` to actual numbers. Colors and design tokens are in `src/index.css`. The contact form intentionally simulates submission; it does not transmit or store messages.

## Deploy (free tier)

**Vercel:** Push this folder to a GitHub repository. Sign in to Vercel, choose Add New → Project, import the repository, choose Vite, and deploy. Build command: `npm run build`; output: `dist`.

**Netlify:** Import the GitHub repository as a new site, use build command `npm run build` and publish directory `dist`. Alternatively run the build locally and upload the `dist` folder through Netlify Drop.

No secrets or environment variables are needed. Hosting free-tier limits and terms may change.

## Files

```text
src/
  App.tsx
  main.tsx
  index.css
  components/  # one component per section, shared motion utilities
  data/content.ts
  hooks/
public/favicon.svg
index.html
package.json
vite.config.ts
postcss.config.cjs
tailwind.config.cjs
tsconfig.json
```

## Verification

The source was assembled in an environment without accessible npm registry dependencies. A full production build and browser/animation test could not be completed there. Run the above typecheck and build commands locally before publishing. Actual frame rates depend on device and browser.
