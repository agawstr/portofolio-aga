# Damar Tyaga Wistara — Personal Portfolio

Portfolio website that brings together web development projects and photography. Built with a minimalist, editorial design and a light/dark theme.

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- next-themes

## Run Locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```
Requires Node.js 18.17 or newer. Fonts (Inter, Instrument Serif) are fetched from Google Fonts at build time, so an internet connection is needed.

## Customizing Content
- Personal info, email, Instagram, portrait: `src/data/profile.ts`
- Projects: `src/data/projects.ts` (images in `public/images/projects/`)
- Photos: put files in `public/images/photography/<event|concert|landscape|automotive|candid|street|portrait>/` and add one entry to `src/data/photography.ts`. Entries marked `placeholder: true` are dummy images; remove them once real photos are added.

## Folder Structure
```
src/app          pages (home, projects, photography, about, contact)
src/components   layout, projects, photography, ui
src/data         editable content
src/types        TypeScript types
public/images    profile, projects, photography
```
