# Remaining delivery roadmap

## Completed foundations
- Phase 1 / 1.1: UI, content layouts, menus, catalog, gallery, basket, RFQ preview.
- Phase 2A / 2B: media slots, image approval/fallback, frontend safeguards; actual photography still pending.
- Codex takeover: documentation, source review, owner-reported successful tests/typecheck/build; HTTP and browser checks still outstanding.

## Next: Phase 2C — focused asset integration and frontend hardening
1. Reconcile local Codex drafts, verify toolchain and capture reproducible HTTP/browser baseline.
2. Fix five-control RFQ grid, quantity editing/validation and step revalidation; add tests. Make keyboard focus/required semantics explicit. Test cross-tab events and write failure; do not persist personal data.
3. Harden media validation and allowed host/path policy, square thumbnails and primary photo selection; test approved, pending, broken and fallback media. Ensure independent ingredient slots and full-logo rendering work. Consolidate conflicting CSS in touched sections without redesign.
4. Obtain original logo and rights-cleared images, verify manifest, store in approved location, populate slots and compare screenshots. No new v0 credits required. Keep missing assets honest.

2026-11-30 progress: the owner's uploaded transparent logo and eight primary product PNGs are integrated at canonical local paths, with measured metadata and asset regression coverage. Hero, separate ingredient, editorial, packaging and journal assets remain pending. Responsive screenshot verification is still limited by browser availability; this update does not mark all Phase 2C/release gates complete.

## Phase 3 — advanced motion
Implement actual layered falling ingredients, realistic models where licensed, lightweight interactive globe and packaging/360 views only where suitable assets exist. Profile mobile performance; reduced motion, pause, offscreen suspension, static fallback and progressive loading. Do not claim working 3D from CSS-only treatment.

## Phase 4 — complete public buyer experience
Finish product content/verified specifications, catalog inquiry actions, accessible forms, partnership workflow, journal and contact; implement validated frontend workflows before enabling any real submission.

## Phase 5 — backend and CMS
Choose database/hosting with owner; design schema/migrations, server APIs and validation, authenticated admin, RBAC, product/publication lifecycle, page builder, media license governance, navigation/footer, inquiries/partnerships, journal, theme/motion, localization, audit and backups. Integrate real email/submission with privacy and anti-abuse controls; test authorization and data isolation.

## Phase 6 — release quality
Review dependency audit and prune unused CLI dependencies safely; separate production from development risk, lockfile and CI. Security headers/CSP/frame policy, rate limit, storage/restore, accessible design, SEO metadata/canonical/sitemap/robots/structured data/social assets using verified domain/content. No guarantees of AI recommendation rankings. Measure LCP/INP/CLS and accessibility; optimize assets/font loading, review analytics/privacy.

## Phase 7 — deployment gate
End-to-end/browser, security, accessibility, performance, operational recovery and content/asset/legal approvals. Protected staging first only with authorization. Owner approves main merge and public production deployment. Do not deploy a placeholder-heavy or unprotected admin site.

Every phase: scoped change, tests, honest results/blockers, commit/push to authorized branch, no automatic main merge. Keep v0 for optional major visual explorations only.

Phase 3A/3B progress: interim hero photo composition and CSS-based falling accents implemented using existing approved assets; real bowl/transparent cutouts, actual 3D, globe, packaging visualization and full browser QA remain outstanding. See PROJECT_STATUS.md.

Phase 3 update: public editorial slots mapped to reviewed open-license photos and credited; an original native WebGL hero scene is implemented, with photographic fallback. Actual browser QA and photorealism review, local caching of external photos, interactive globe and packaging remain release work.

Phase 3C/3D implemented: interactive schematic orthographic globe and six-face CSS 3D carton concept, plus public-page motion. No destination claims or final package specifications. Browser QA and full suite remain release gates; next substantive milestone is completing buyer workflows and secure backend/CMS.

Phase 4 functional draft workflow implemented: validated RFQ/contact/partnership review, copy and text download; shared versioned validation contract and backend design notes. Verified commercial details, real submissions, database/authentication and admin CMS are still pending. See BACKEND_CONTRACT.md before enabling persistence.

Phase 5A: real local SQLite development database, owner login, protected dashboard and product draft persistence are implemented. Production provider, secure production identity, public publishing, media, pages, inquiries and remaining modules are next. See LOCAL_CMS.md. Never deploy local dev auth.

Phase 5B.1: local catalog CRUD (archive instead of irreversible delete), separate owner publishing, existing category assignment, v2 migration. Follow with safe media upload and category definition management. Production persistence, CMS pages and inquiries remain outstanding.

Phase 5B.2 local product media: computer upload, reusable media library, single replacement product photo and video, separate draft/live references, bounded media serving, schema v3. Multi-image editing, general site media slots and production storage remain pending.

Phase 5C.1: typed content builder for eight existing pages, separate publication, media library references and original page restore. Existing layout blocks remain fixed; full original section editing, direct site media upload, journal and localization remain future work.
