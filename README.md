# Praburam S — AI & Machine Learning Developer Portfolio

A production-ready personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion for **Praburam S** — AI & Machine Learning Developer.

## Features

- **Editorial Studio Design**: High-contrast blue and white palette (`#F5F6FC`, `#FFFFFF`, `#1451F5`, `#071536`) with Playfair Display serif headlines, Inter body typography, JetBrains Mono technical labels, and controlled glassmorphism.
- **Reconstructed 3D Glass Hero Artwork**: Layered translucent blue glass panes, curved SVG architectural ribbons, specular highlights, floating expertise panel with 3D AI chip graphic, and equal-width project preview cards.
- **Complete Sections**: Home, About, Projects, Skills, Experience, Achievements, and Contact.
- **Photo-Based Achievement Gallery & Viewer**: 2×2 showcase featuring 4 technical and creative achievements with all 8 original event photographs and certificates, plus an interactive glass modal viewer with zoom, full-screen mode, keyboard navigation, and mobile swipe support.
- **Dedicated Project Case Study Pages**:
  - `/projects/alertvision` — AlertVision (AI-Powered Smart Surveillance System) with all 12 original screenshots.
  - `/projects/civicshield-ai` — CivicShield AI (Intelligent Crime Reporting System) with all 13 original screenshots.
- **Interactive Screenshot Lightbox**: Full-screen viewer with zoom in/out, keyboard arrow navigation, Escape to close, and mobile swipe support.
- **Resume Integration**: Direct download and preview of `PRABU-CV.pdf`.
- **Responsive & Accessible**: Tested across mobile, tablet, and desktop viewports with keyboard navigation and `prefers-reduced-motion` support.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Vercel
This repository includes `vercel.json` with SPA route rewrites so `/projects/alertvision` and `/projects/civicshield-ai` work on direct navigation and refresh.

1. Connect the repository to Vercel or run `vercel`.
2. Build command: `npm run build`
3. Output directory: `dist`

### Netlify
This repository includes `public/_redirects` for SPA route fallback.

1. Connect the repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
