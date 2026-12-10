# ATELIER NOIR
## Technical Requirements

### 1. Architecture
Build a frontend-only Next.js application using the App Router.

Recommended stack:
- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Local mock data.

### 2. Suggested Folder Structure

```text
atelier-noir/
├── public/
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── shop/
│   │   ├── product/[slug]/
│   │   ├── collections/
│   │   ├── living-room/
│   │   ├── bedroom/
│   │   ├── dining/
│   │   ├── workspace/
│   │   ├── about/
│   │   ├── journal/
│   │   ├── contact/
│   │   ├── wishlist/
│   │   ├── cart/
│   │   └── checkout/
│   ├── components/
│   │   ├── layout/
│   │   ├── products/
│   │   ├── shopping/
│   │   ├── forms/
│   │   └── ui/
│   ├── data/
│   │   ├── products.ts
│   │   ├── collections.ts
│   │   ├── articles.ts
│   │   └── testimonials.ts
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
├── package.json
└── README.md
```

### 3. Data Models

Product:
- id
- name
- slug
- category
- collection
- price
- description
- images
- materials
- finishes
- dimensions
- care
- sku
- tags
- featured

Collection:
- id
- name
- slug
- description
- image
- productIds

Article:
- id
- title
- slug
- excerpt
- content
- image
- publishedAt
- category

### 4. State Management
Use React state and reusable hooks for:
- Cart.
- Wishlist.
- Search.
- Filters.
- Sorting.
- Product options.

Persist cart and wishlist using localStorage.

Handle initial hydration carefully to avoid server/client mismatch.

### 5. Authentication
No authentication is required.

### 6. Database
No database is required.

All demonstration data must live in local TypeScript data files.

### 7. Backend
No backend is required.

Do not introduce unnecessary API routes or server infrastructure.

### 8. Security and Privacy
- Do not collect payment card details.
- Do not transmit checkout information.
- Do not store checkout personal information.
- Validate all form inputs.
- Avoid exposing secrets.
- No API keys are required.

### 9. SEO
Implement:
- Page titles.
- Meta descriptions.
- Semantic headings.
- Descriptive image alt text.
- Open Graph metadata.
- Clean URLs.

### 10. Performance
- Optimize images.
- Lazy-load below-the-fold imagery.
- Avoid unnecessary client components.
- Keep JavaScript bundles efficient.
- Use reusable components.
- Avoid layout shifts.

### 11. Error Handling
Provide graceful fallbacks for:
- Missing products.
- Invalid routes.
- Missing images.
- Empty cart.
- Empty wishlist.
- Invalid form data.

### 12. Testing
Verify:
- All routes.
- Navigation.
- Search.
- Filters.
- Sorting.
- Wishlist persistence.
- Cart persistence.
- Quantity calculations.
- Checkout validation.
- Responsive layouts.
- Keyboard accessibility.

### 13. Deployment
Prepare the application for deployment on Vercel.

Include:
- README.
- Installation instructions.
- Development command.
- Production build command.
- Deployment instructions.

### 14. Completion Criteria
The website must run without build errors, have all required pages, use consistent branding, and provide functional interactions throughout.
