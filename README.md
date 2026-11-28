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

## Photography and branding status

Media slots require explicit `approved` status, source, license, ownership/credit, alt text, image dimensions, focal point, and a local or company-controlled storage location before rendering. Supplied reference URLs and their descriptions are recorded in `lib/media.ts` as pending, design-reference-only entries; commercial rights and original ownership are unverified, so they are not loaded or published. The original MEBAA logo file was not included as a standalone asset and must be provided before replacing the current text-and-mark fallback. Distinct editorial slots and six independent hero ingredient slots are ready for approved files. Product photos are presented in a consistent 4:3 frame when supplied.

No AI-generated photography, unlicensed media, or full-page screenshots are used.
