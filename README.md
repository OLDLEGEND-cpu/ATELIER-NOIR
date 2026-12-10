# ATELIER NOIR — Objects for Considered Living

A luxury furniture e-commerce concept and digital showroom built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

> **Concept Demo Notice:** This is a frontend-only concept application. All product data is stored locally in TypeScript files, wishlist and shopping bag state persist in browser `localStorage`, and checkout, contact, and newsletter forms are simulated without transmitting personal or payment data.

## Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Typography:** Cormorant Garamond & Inter (`next/font/google`)
- **State Persistence:** Browser `localStorage`

## Pages & Routes

1. `/` — Home (Editorial hero, featured objects, room categories, collections, craftsmanship, journal preview, testimonials, newsletter)
2. `/shop` — Complete 24-product catalogue with search, multi-facet filters, and sorting
3. `/product/[slug]` — Product details with image gallery, finish selector, quantity controls, specifications, and related products
4. `/collections` — Material series overview (`Monolith`, `Solstice`, `Atelier Line`, `Nocturne`)
5. `/collections/[slug]` — Individual collection showcase
6. `/living-room` — Living Room catalogue
7. `/bedroom` — Bedroom catalogue
8. `/dining` — Dining catalogue
9. `/workspace` — Workspace catalogue
10. `/about` — Brand story & material provenance
11. `/journal` — Editorial essays with category filtering
12. `/contact` — Flagship showroom details & validated inquiry form
13. `/wishlist` — Saved wishlist persisted in `localStorage`
14. `/cart` — Shopping bag with quantity updates & subtotal/delivery calculation
15. `/checkout` — Simulated checkout demonstration (no payment card fields)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Vercel)

This project is ready for zero-configuration deployment on Vercel:

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Keep the default Next.js build command (`npm run build`) and output settings.
4. No environment variables or API keys are required.
