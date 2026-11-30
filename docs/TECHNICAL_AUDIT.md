# Technical takeover audit — 2026-11-29

Scope: GitHub tree and selected application source at a29d740e9f69702d0de67a43d6a83274854c377e; compared with original requirements and owner-provided Codex transcript. No application edits made. Source observations are not a browser, vulnerability exploit or deployment certification. Local Codex draft contents and its complete command logs were not available.

## Priority findings
| Priority | Finding and evidence | Acceptance / next action |
|---|---|---|
| Release blocker | No database/API/authentication. app/[...segments]/page.tsx admin and login are preview; noindex is not authorization. Contact/RFQ intentionally do not submit. | Protect admin server-side before enabling real data or release; validate API and access controls, no fake success. |
| High | Media approval has typed metadata and explicit status, but lib/media.ts isApprovedMedia calls trim()/startsWith() and reads focalPoint without runtime shape checks. A CMS payload missing fields can throw. Company-controlled is self-declared; any https URL passes that branch while next.config.mjs allows only one remote hostname. | Validate unknown data safely, allow approved storage/path/host only, document rights/approval separately; add malformed-input, unsupported-host, missing-file and fallback tests. |
| High | All 11 supplied references are pending; mediaAssets, heroIngredientAssets, editorialAssets and journalAssets are empty. No original logo or actual 3D assets. | Acquire rights-cleared assets and confirm rendered hero/gallery/branding in browser. |
| High | RFQ row has five children (name, quantity, unit, packaging, remove) in components/product-inquiry.tsx, but app/globals.css desktop .quote-product-row has four columns at line 398. | Responsive five-column layout where space permits; tablet/mobile wrap intentionally. Verify at narrow desktop and zoom. |
| Medium | Quantity controlled input rejects blank edits immediately, HTML min=0.01 but basket validator only requires finite positive number; no clear product-specific precision/upper bounds. components/product-inquiry.tsx and lib/inquiry-basket.ts. | Allow draft input, validate on blur/continue, align unit/precision/min/max and show errors; re-read valid basket before advancing. Units kg/lb/metric ton remain defaults. |
| Medium | ProductVisual photo class forces 4:3!important for every variant, including thumbnail; square thumbnail container competes with photo ratio. Home selects first product-kind image without checking approved status before selection. | Variant-specific ratio and select first approved primary image; test pending-first/approved-second, gallery with 1/5 images and fallback. |
| Medium | Product data is statically filtered (publishedProducts and productBySlug initialized at module load); safe for current static catalog, not dynamic CMS publication changes. addInquiryProduct does not recheck current status itself; validateInquiryItems does. | Re-query published state and enforce server-side visibility when CMS arrives; add draft mutation/publication tests. |
| Medium | Gallery modal traps keyboard via helper, scroll lock; no actual approved photos to exercise. Media failure levels in several components do not reset on source changes; ProductVisual resets on asset.src. | Test source replacement and failure recovery, focus/inert background, keyboard/screen reader and mobile touch. |
| Medium | Header search/menu improvements present; mobile and keyboard behavior require real browser verification. RFQ required markers visual but controls do not expose required attribute; step changes do not focus new heading. | Add semantic required states, focus and error announcement, verify popup dismissal/return focus. |
| Medium | CSS remains layered with legacy overrides, mobile hero uses fixed-ish clamp and absolute layers; external Google Fonts. | Consolidate only with visual regression evidence; test longer/localized text, zoom, 360–1440px and real assets. |
| Medium | Metadata exists for routes and admin/RFQ noindex; no app/sitemap.ts, app/robots.ts, canonical setup or JSON-LD routes in tree; default v0 generator metadata and fallback favicon remain. | Add verified-domain metadata and structured data, remove generator when appropriate, replace favicon with approved asset. Do not invent facts. |
| Medium | next.config.mjs sends nosniff, referrer policy, HSTS and permissions policy; no explicit CSP/frame protection. Production Analytics rendered in app/layout.tsx. | Verify headers on HTTPS, define CSP/frame policy after integration, review analytics disclosure and retention, no secrets. |
| High before release | Codex reported 29 advisories (2 high, 23 moderate, 4 low), paths under shadcn CLI dependency. package.json lists shadcn as runtime dependency. No audit JSON or advisory IDs available. | Run pnpm audit and pnpm audit --prod, preserve exact output, check runtime reachability and unused CLI usage; remove/move/update only after testing and lockfile review. No automatic mass audit fix. |
| Medium | package.json test uses node --experimental-strip-types; no Node engines or lint/browser script. Codex Node 20/pnpm launcher failed initially; isolated Node 22.23.5 passed. | Document compatible tested toolchain, verify pinned pnpm independently and add CI/browser checks; don't change lockfile in docs phase. |

## Positive verified source changes
Strict tsconfig and no ignoreBuildErrors; next/image enabled; media references pending; separate ingredient/editorial/journal slots; search and URL categories; cross-tab storage handlers; phone validation requires digits; decimals accepted; RFQ does not persist personal details; gallery helper and focus trap; noindex for admin and quote; route segment length validation. Test source contains eleven data/helper tests, not end-to-end browser coverage.

## Run remaining checks locally
From a clean project root, use the Node and pnpm executable that succeeded in Codex (reported Node 22.23.5; actual pnpm CLI version not provided). Record versions, preserve lockfile:
```powershell
node -v
pnpm -v
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm build
pnpm audit --json
pnpm audit --prod --json
pnpm start --port 3000
```
In a second PowerShell terminal:
```powershell
$base = 'http://localhost:3000'
$paths = @('/', '/products', '/products/berbere', '/our-origins', '/about', '/processing-packaging', '/quality', '/global-markets', '/partnership', '/request-quote', '/journal', '/journal/ethiopian-spices', '/contact', '/privacy', '/terms', '/admin', '/admin/login', '/products/no-such-product', '/products/berbere/extra', '/no-such-page')
foreach ($path in $paths) {
  curl.exe -s -o NUL -w "%{http_code} $path\n" "$base$path"
}
curl.exe -sI "$base/"
curl.exe -s "$base/admin" | Select-String 'noindex'
curl.exe -s "$base/admin/login" | Select-String 'noindex'
curl.exe -s "$base/request-quote" | Select-String 'noindex'
```
Expected: valid routes 200, invalid slugs/extra segments/unknown page 404 (verify actual HTTP status, not just error content); confirm title/meta robots and configured security headers. If article slug differs, inspect lib/content.ts for current slugs. Local HTTP is not proof of HTTPS security or browser behavior. Capture actual outputs, then test responsive layouts, search/menu keyboard use, gallery, cross-tab basket, RFQ and image errors in browser. Do not record success without evidence.

## Evidence links
[Baseline commit](https://github.com/Yabu920/mebaa-website-development/commit/a29d740e9f69702d0de67a43d6a83274854c377e); [Phase 2B changes](https://github.com/Yabu920/mebaa-website-development/compare/1b127db...a29d740). See repository-relative files above, and [project status](PROJECT_STATUS.md) for reported vs independently verified checks.

## Independent local asset-integration verification — 2026-11-30

Source before integration: `29a444355a00248e6b4e095962525e88b0de9ed9`, fetched and fast-forwarded on `feature/mebaa-phase-one-refinements`. This entry records actual execution in the shared Windows workspace and supersedes earlier verification limitations only for the checks listed here.

| Check | Actual result |
|---|---|
| Baseline existing tests | 14/15 passed. The failure was the obsolete `companyProfile === {}` assertion; a prior footer change set `{ social: [] }`. The assertion now matches that existing empty configuration. |
| Tool versions | Isolated Node 22.23.5, installed pnpm CLI 10.12.1. Automatic pnpm version switching disabled because of the already documented local pinned-launcher issue. No dependency/lockfile changes. |
| Frozen install | Passed, exit 0, lockfile up to date / already up to date (18.1s). Used the existing dependency cache. |
| Full repository test script | Passed, exit 0: 17 tests, 17 passed, 0 failed/skipped. Two added cases verify all product-to-file mappings, PNG signatures/intrinsic dimensions and original-logo alpha-channel/full-wordmark configuration. Existing module-type warning remains. |
| Strict TypeScript | Passed, exit 0: `pnpm typecheck` / `tsc --noEmit`. |
| Production build | Passed, exit 0: Next 16.4.6 / Turbopack, compiled in 42s; build TypeScript completed in 13.5s. Homepage/not-found prerendered and catch-all dynamic. |
| Build warning | No production metadataBase/domain is configured; Next resolved social-image URLs against `http://localhost:3000` in this local build. Logo image metadata is registered, but a real public origin must be configured before production sharing. No company domain was guessed. |
| Asset originals | All nine canonical files measured/visually inspected. Original logo is already transparent (corner alpha 0); no generated image or background edit. Checksums in the asset manifest. |
| Production HTTP smoke | Passed, exit 0: 33 checks on `127.0.0.1:3101`. Fourteen valid pages returned 200; an unknown path returned 404. Checked homepage/catalog/all eight details/RFQ/contact/admin/login logo, icon/social metadata and absence of duplicated wordmark/CSS logo markup; catalog had all eight real photos and detail main images used contain. All nine original PNG responses and nine optimized WebP responses returned 200. At requested width 640 / quality 75 the optimized responses were 16,362–85,900 bytes (logo 24,108 bytes); these are smoke-check results, not a general performance benchmark. |
| Browser QA | Blocked: supported browser runtime returned `No browser is available`; troubleshooting/discovery returned `[]`. No responsive screenshots, computed-style, interaction or visual-match pass claimed. |
| Diff/dependency inputs | Whitespace checks passed; package manifest, lockfile and remote-host configuration unchanged. |

The existing source-confirmed media validation and RFQ/grid safeguards now come from later Phase 2C commits, not the old takeover baseline. Uploaded assets are registered under the owner's explicit authorization; eleven pending external reference records stay pending. Inquiry functionality remains a non-submitting text-only preview.

Remaining asset limits: Koseret's supplied file shows dried leaves rather than powder and is 480×320; Mitmita is 480×534. The requested mappings are retained with accurate alt text; low-resolution source detail cannot be restored by Next Image. Hero, original ingredient layers, editorial and packaging photography remain outside this change. Prior dependency advisories were not re-audited or remediated during this asset task. No public deployment or merge into main.
