# Pointa: Logistics SaaS Landing Page Template

A landing page for a fleet and load-planning product. The product mockups (dashboard, vehicle selector, axle load, cargo sections, blueprint) are built in HTML and CSS rather than screenshots, so they stay sharp at every size and are easy to edit.

Built with **Next.js 16 (App Router), React 19, Tailwind CSS v4, GSAP, Motion and Lenis**.

## Features

- Line-by-line heading reveals and a pinned, scroll-scrubbed load-planning section
- Live product mockups in code: dashboard, vehicle selector, axle load gauge, cargo sections and blueprint
- Animated counters, a logo marquee and a testimonial slider
- An FAQ accordion and hover effects built with Motion
- Buttons with a text-roll hover effect
- A navbar that hides on scroll down and shows on scroll up
- Smooth scrolling with Lenis, synced to ScrollTrigger
- Optimized images through `next/image` and fonts through `next/font`
- Respects `prefers-reduced-motion`

## Sections

Hero → About → Core Features → Load Planning → Platform → Use Cases → FAQ → Testimonials → CTA → Footer

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | GSAP 3 + ScrollTrigger, Motion |
| Smooth scroll | Lenis |
| Icons | lucide-react |
| Fonts | Inter Tight (headings), Inter (body) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
npx serve out    # preview the build locally
npm run lint     # ESLint
```

## Customize

- **All copy and data:** `lib/content.ts`
- **Image paths:** `lib/assets.ts`
- **Colours and global styles:** `app/globals.css`
- **Sections:** `components/sections/`
- **Product mockups:** `components/mockups/`
- **Shared UI** (Button, Counter, Reveal, SplitHeading, SectionCard): `components/ui/`

## Project structure

```
app/                     layout, page, global styles
components/layout/       Navbar, Footer, SmoothScroll
components/sections/     Hero, About, CoreFeatures, LoadPlanning, ...
components/mockups/      HTML/CSS product mockups
components/ui/           reusable pieces
lib/                     content, assets, GSAP setup
public/images/           trucks, containers, photos, avatars
```

## Deploy

The site is a static export (`output: "export"` in `next.config.ts`): `npm run build` writes the whole site to `out/`, so it runs on any static host.

**Cloudflare Pages:**

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |

It also works on Vercel and Netlify with the same build command and output folder.

**Cloudflare Workers** (Workers Builds, deploy command `npx wrangler deploy`): use build command `npm run build`. [wrangler.jsonc](wrangler.jsonc) already points Wrangler at the build folder. If your Worker has a different name, change `name` in that file to match it.
