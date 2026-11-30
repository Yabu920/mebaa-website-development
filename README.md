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

Media slots require explicit `approved` status, source, permission/license, credit, alt text, image dimensions, focal point, and a local or company-controlled storage location before rendering. The owner-uploaded original transparent logo and eight product PNGs are now registered in `lib/media.ts`, stored under `public/media/branding` and `public/media/products`, and connected to the product records. The full logo replaces the fallback wordmark in the header/footer and is used by icon/social metadata. Catalog, homepage and related product photos retain 4:3 frames; main and zoom gallery views show the complete image without distortion. See `docs/ASSET_MANIFEST.md` for actual dimensions, file mappings and authorization.

The eleven older reference URLs remain pending and unpublished; their rights status has not changed. Hero, editorial, packaging, journal and six independent hero ingredient slots still await their own approved files. The inquiry remains a text-only, non-submitting preview. The existing white page canvas, green rounded footer, typography and layout are preserved.

No AI-generated photography, unlicensed media, or full-page screenshots are used.
