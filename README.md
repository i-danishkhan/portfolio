# Muhammad Danish Khan — Portfolio

Personal portfolio built with **Next.js App Router (16.5)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- Sticky navigation with monogram, active section tracking, GitHub/LinkedIn links, resume link, and accessible mobile `<dialog>` drawer
- Hero section with editorial typography (`Instrument Serif`, `Outfit`, `JetBrains Mono`) and restrained amber accent (`#d7a15a`)
- About section with quick-facts card sourced from the resume
- Categorized Skills grid (`Frontend`, `Backend`, `Databases`, `Cloud & DevOps`, `AI / ML`, `Languages`, `Tools & practices`)
- Featured Projects (`HelpGhar`, `DaniMate`, `ServiceHub`) with verified live demo links and an accessible Case Study modal
- Education & Hackathon timeline grounded in the resume
- Contact footer with one-click copy-to-email button, validated Server Action contact form (`CONTACT_WEBHOOK_URL` webhook or `mailto:` fallback), and social links
- Static prerendering, OpenGraph / Twitter cards, dynamic icon, `sitemap.xml`, `robots.txt`, and Person JSON-LD structured data

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Updating Content & Remaining TODOs

All site copy, links, projects, skills, and timeline entries live in [`src/content/site.ts`](src/content/site.ts).

Items explicitly marked `TODO` because they were not present in the resume PDF:

- GitHub repository URLs (`repoUrl`) for `HelpGhar`, `DaniMate`, and `ServiceHub`
- Verified measurable outcomes (`outcome`) for each project
- Formal work experience entries, if applicable

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
CONTACT_WEBHOOK_URL=
```

- `NEXT_PUBLIC_SITE_URL`: Canonical URL used for OpenGraph, sitemap, and robots metadata.
- `CONTACT_WEBHOOK_URL`: Optional endpoint that receives contact form submissions as JSON (`{ "name", "email", "message", "sentAt" }`). When unset, form submissions validate server-side and generate a pre-filled `mailto:` draft link.
