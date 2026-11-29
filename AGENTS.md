# MEBAA development instructions

## Project and authority
- MEBAA GENERAL TRADING PLC is an Ethiopian processed foods and spices exporter. This repository is a Next.js App Router frontend with TypeScript, React, Tailwind CSS and custom styles. It is not yet a production CMS.
- Work on `feature/mebaa-phase-one-refinements` unless the owner authorizes another branch. Baseline for takeover: a29d740e9f69702d0de67a43d6a83274854c377e. Fetch and inspect the current branch before editing. Preserve unrelated local changes; never force-push, merge to main or deploy without explicit approval.
- Read [design](docs/DESIGN.md), [status](docs/PROJECT_STATUS.md), [roadmap](docs/ROADMAP.md), [audit](docs/TECHNICAL_AUDIT.md), and [assets](docs/ASSET_MANIFEST.md). Update status and relevant docs when a phase changes.

## Non-negotiable design and content
- Preserve the approved warm cream/ivory, olive and terracotta identity, Fraunces editorial serif and Manrope UI typography, rounded navigation, Ethiopian textiles, and photography-led bowl composition. Do not replace it with generic SaaS styling or a dark theme.
- Do not embed a full-page design screenshot. Build accessible HTML, reusable components and independent image/ingredient layers. Keep catalog and related photos 4:3; square thumbnails; responsive, unclipped main gallery.
- Use real, rights-cleared photography only. Document source, credit/ownership, license, dimensions, alt, focal point, storage and approval; keep reference-only assets unpublished. Do not generate AI photography or fabricate company facts, contact details, claims, certificates, market routes, product specifications or commercial terms. Do not label generic stock facilities as MEBAA.
- No fake authentication, successful submissions, metrics, 360-degree scenes or 3D claims. Use honest preview states until verified backend/assets exist. Do not store buyer personal information in browser persistence.

## Engineering
- Keep TypeScript strict; never reintroduce ignoreBuildErrors. Use centralized typed content/media, safe validation, responsive components and explicit loading/error/empty states. Reuse category links and product publication rules.
- Use keyboard accessible controls, focus management, reduced-motion and pause controls, mobile/tablet layouts, optimized images and lazy-loaded 3D if appropriate.
- Treat draft products, unverified specifications and unauthorized media as non-public. Admin noindex is not authorization. Before enabling a backend enforce server-side validation, session security, RBAC, upload safety, rate limits, audit logs and privacy/retention policy.
- Do not commit secrets, credentials, production data or unlicensed binary assets. Do not auto-fix dependency advisories blindly; assess dependency paths and update deliberately with lockfile and regression checks.

## Verification and reporting
- Use a Node/pnpm combination actually compatible with the pinned lockfile and test runner (see audit). Record versions. Run frozen install, `pnpm test`, `pnpm typecheck`, `pnpm build`, production HTTP checks, responsive browser tests when available. Record exact results or blockers; never imply a check passed if not run.
- Use focused phases, review diff and test results, commit and push only authorized changes; report previous/new SHA, comparison URL, changed files, results, residual risks and preview URL if available. Do not deploy publicly or merge into main.
