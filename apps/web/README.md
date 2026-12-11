# MUSCLE MAP Web

Responsive web experience built with React, TypeScript and Vite.

## Run locally

From the repository root:

```bash
npm install
npm run dev --workspace @muscle-map/web
```

Or from this directory:

```bash
npm install
npm run dev
```

## Current web foundation

- Responsive marketing/product landing experience
- Editorial dark visual system with lime accent
- Image-led hero, anatomy preview, training plan cards and exercise catalogue
- Interactive muscle-group selector
- Exercise search and category filters
- Responsive mobile navigation
- Clear placeholders for upcoming 3D anatomy, personal workspace and exercise detail flows

The current exercise cards are curated preview content. The existing 234-entry Stoppani source catalogue and 49-structure anatomy dictionary remain in the mobile data layer and are not overwritten. The next integration step is to expose the reviewed shared exercise/anatomy data to this web app through a typed shared package or API.

Images currently load from Unsplash URLs and require an internet connection. Replace with licensed, locally hosted assets before production. Anatomy labels are illustrative UI annotations, not validated muscle activation data.
