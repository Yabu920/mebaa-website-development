# MEBAA website

A responsive Next.js App Router frontend for MEBAA General Trading PLC. The existing cream, olive, terracotta, Fraunces, and Manrope design system is retained; no production backend or admin authentication is enabled.

## Local development

- Install dependencies: `pnpm install`
- Start the development server: `pnpm dev`
- Type-check: `pnpm typecheck`
- Run functional data-model tests: `pnpm test`
- Create a production build: `pnpm build`

## Main routes

- `/` — homepage
- `/products` — searchable and sortable catalog; filter with `?category=Spice%20blends`, `?category=Flours%20%26%20pulses`, or `?category=Herbs%20%26%20spices`
- `/products/[slug]` — product detail and replaceable image gallery
- `/our-origins`, `/about`, `/processing-packaging`, `/quality`, `/global-markets`, `/partnership`
- `/request-quote` — browser-persisted product basket and multi-step RFQ preview
- `/journal`, `/journal/[slug]`, `/contact`
- `/admin` — preview only; authentication is explicitly unavailable

## Content and integrations

Product and article content lives in `lib/content.ts`. Product records include optional CMS-ready fields for specifications, packaging, product/packaging/ingredient images, FAQs, documents, verified certifications, and SEO metadata. `companyProfile` is intentionally empty until verified company history, mission, vision, contact/social links, or certification details are supplied. The frontend does not invent business facts or submit RFQs; personal buyer details are not persisted.

The RFQ basket uses browser storage so product selections survive navigation and reloads. No inquiry submission endpoint or backend has been approved or connected.

## Phase 2 asset dependencies

- Approved hero bowl composition and separate falling ingredient assets
- Authentic product photography and packaging images
- Verified company and processing photographs
- Original MEBAA logo file (the attached source URL could not be downloaded in this workspace)

All current product and company media areas remain replaceable slots. No AI-generated photography or full-page design screenshots are used.
