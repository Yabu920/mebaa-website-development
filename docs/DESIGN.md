# MEBAA approved design direction

Reference: owner-approved homepage and 14-page mockup collection shared in the project conversation. They are visual direction only, not production photography. Original reference files are not committed in the audited repository; request an approved copy if pixel-level verification is necessary. Preserve the existing design rather than reinterpreting it.

## Current design tokens
From app/globals.css at takeover baseline (not a new palette):
| Token | Value |
|---|---|
| page-background | #ffffff |
| footer-background | #285437 |
| cream | #f8f2e8 |
| paper | #fffaf2 |
| sand | #eadfce |
| ink | #18251a |
| muted | #645c50 |
| olive | #3d541d |
| olive-deep | #2d4318 |
| rust | #bf4e25 |
| gold | #d5a63a |
| radius | 1.35rem |
| shadow | 0 15px 45px rgba(79,54,24,.09) |

Typography: Fraunces (expressive editorial headings, italic emphasis), Manrope (body, navigation and controls). Currently imported from Google Fonts; evaluate self-hosting/next/font later. Use readable responsive sizes, adequate contrast, semantic headings and visible focus.

Original branding integrated 2026-11-30: use the owner's transparent 3:1 MEBAA full-wordmark PNG, without the old CSS mark or duplicated text when it loads. Preserve the original colors. Use a small white logo backing inside the existing green footer for legibility; retain the white page and rounded green panel. Product cards/related photos keep 4:3 cropping, while main/zoom gallery images contain the full uploaded photograph without distortion.

## Public experience
- Header: pill-shaped light navigation, original logo once supplied, accessible category-first Products menu (select category to reveal products) and Quality & Export menu, search, inquiry count, Contact and Journal; responsive mobile menu.
- Home: prominent headline “The taste of Ethiopia, crafted for the world.” Left editorial copy/CTAs, right stable wooden bowl with Shiro, Berbere, Mitmita, chili, chickpeas, herbs, subtle Ethiopian woven textile; separate ingredient layers. Later motion should descend gently with depth and variation without obscuring text. No screenshot background or fake 3D. Use reduced motion/static fallback and user pause.
- Catalog/detail: category cards above the searchable/filterable product grid, all products visible by default; authentic consistent 4:3 product photos, dynamic gallery with square thumbs, zoom when available, product information and add-to-inquiry (not retail checkout).
- Origins, About, Processing & Packaging, Quality, Global Markets, Partnership, Journal/article, Contact: distinctive editorial sections, light backgrounds, natural photography and purposeful CTAs. Actual processing, destinations and certificates require company confirmation.
- Quote: three-step current preview (products/quantities/units/packaging, buyer details, review). Keep honest non-submitting state until secure backend.
- Footer: wider forest-green (#285437) rounded panel on the white (#ffffff) page canvas, larger readable text, organized navigation, products and export links; only verified contacts and social URLs. Keep cream for existing editorial components.
- Admin/login: matching branding; clearly marked preview until protected backend. Future page builder, media library, products, inquiries, roles, theme/motion controls, translations and SEO.

## Acceptance
Compare actual desktop/mobile screenshots against approved references after real assets are supplied; check 360, 390, 768, 900, 1024, 1280, 1440px, 200% zoom, longer copy and reduced-motion. No clipping, overlap, horizontal overflow, invisible focus or inaccessible interactions. Do not claim screenshot fidelity without actual browser review.
