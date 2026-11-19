# Mohammed M.M. Shamaa — Portfolio

A responsive, bilingual (English and Arabic) portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. It includes a dark and light theme, RTL support, project showcases, contact links, metadata, and generated sitemap and robots files.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import `Mohammed-Shamaa/My-Portifolio`.
4. Keep the detected Next.js framework and default build settings. No environment variables are required.
5. Select **Deploy**. Vercel will run `npm run build` and publish the site.
6. Add a custom domain in the project's **Settings → Domains** if desired.

The canonical and social preview URL in `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` is currently `https://mohammed-shamaa.vercel.app`. Update those values if the production domain differs.

## Content and assets

- Edit all English and Arabic copy in `src/data/content.ts`.
- Portfolio components are in `src/components/Portfolio.tsx`; global styles are in `src/app/globals.css`.
- Project logos and the profile photo are in `public/images/`.
- The CV download points to `public/cv.pdf`. Add your own CV at that path to enable the download; the file is intentionally not included.

## Contact form

The form validates the visitor's name, email, and message, then opens their default email application with a prefilled message. It requires no server or third-party form service.
