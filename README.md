# Studio Arquitectura

Portfolio website for a premium architecture studio with editorial minimalist design.

## Pages

- **/** - Home page with hero, featured projects, philosophy, services, reputation
- **/proyectos** - Projects archive with category/year/status filters
- **/proyectos/:slug** - Project detail page with gallery
- **/estudio** - About page with team, methodology, awards
- **/servicios** - Services page with detailed offerings
- **/prensa** - Press & Awards page
- **/contacto** - Contact form page

## Design System

- **Typography**: Cormorant Garamond (headings) + Inter (body)
- **Colors**: Neutral palette (white/cream/black) + sand/terracotta accents
- **Style**: Editorial minimalism, Swiss grid, elegant micro-interactions

## Tech Stack

- React + TypeScript
- React Router v6
- Tailwind CSS + shadcn/ui
- Framer Motion (animations)
- React Query

## Structure

```
webapp/src/
├── components/
│   ├── layout/     # Navbar, Footer, Layout
│   └── ui/         # shadcn components
├── data/
│   └── projects.ts # Project data and types
├── pages/
│   ├── Index.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Studio.tsx
│   ├── Services.tsx
│   ├── Press.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
└── lib/
    └── utils.ts
```
