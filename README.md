# Poyi Ou portfolio

A personal portfolio for projects, education, experience, and technical skills. The interactive terminal is a client-side simulation; it does not execute shell commands. Contact links open email and social profiles directly.

## Stack and setup

Next.js, React, TypeScript, and CSS. Install Node.js 20.9 or newer and then run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check TypeScript and make a production build:

```sh
npx tsc --noEmit
npm run lint
npm run build
npm start
```



## Updating content

Update GPA values in `app/data.ts`. Page content lives in `app/components/Overview.tsx`, `Work.tsx`, `Journey.tsx`, and `Toolkit.tsx`. The terminal's virtual files and commands are in `app/interactions.js`; update those when related biographical details change. Styling is in `app/globals.css`. The original logo is in `public/branding/logo-source.png` and the web version and app icons were derived from it.

## Deployment

Deploy as a Next.js application using `npm run build` and `npm start`, or connect the repository to a Next.js hosting provider such as Vercel. The security headers in `next.config.ts` require a Next.js server or a compatible deployment adapter. Set an absolute public site URL as `metadataBase` in `app/layout.tsx` once the production domain is known so social preview images resolve correctly. Review public links and biographical details before publishing. Keep transcripts, résumés, and private reference documents out of the repository and deployment.

### GitHub Pages

In the repository Settings → Pages, select GitHub Actions as the source. The Pages workflow builds and deploys the static export from main. It uses the Pages configuration to resolve the site URL and repository base path. A local preview of the static build can be generated with:

```sh
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/portfolio NEXT_PUBLIC_SITE_URL=https://pou14.github.io/portfolio npm run build
```

The output is in `out/`. Serve the export under the configured base path. Server security headers in the Next.js configuration are not applied to GitHub Pages, which hosts only static files.
