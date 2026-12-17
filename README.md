# Muhammad Farhan

Portfolio for Muhammad Farhan, a MERN stack and React Native developer based in Pakistan. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

Placeholder posts stay marked in `src/data/posts.ts`. Project write-ups live in `src/data/projects.ts`. Drop screenshots into `public/images/projects/<slug>/` as `cover.png` and `01.png`–`04.png`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run lint
npm run build
npm start
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, import the repository. Framework preset: Next.js. Root directory: the repo root.
3. Leave the build command as `npm run build` and the output as the Next.js default. No environment variables are required.
4. Deploy. Vercel serves `/` (single-page sections for work, about, blog, and contact) and `/work/[slug]` for project case studies.

## Portrait

The black and white cutout lives at `public/images/farhan-cutout-bw.png` (741x933, transparent PNG). The hero uses `public/images/farhan-hands-clasped.webp` and the landing about section uses `public/images/farhan-armchair.webp`, both through `next/image`. A colour copy of the same photo is at `public/images/farhan-cutout-color.png` and is not used by any page. Replace the black and white file to update the portrait. Do not substitute a different person.
