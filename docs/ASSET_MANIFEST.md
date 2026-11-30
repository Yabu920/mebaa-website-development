# Media and branding manifest

Audit baseline: a29d740e9f69702d0de67a43d6a83274854c377e. At that baseline no approved image assets were populated. The owner-uploaded logo and eight local product PNGs were integrated on 2026-11-30; see the current register below. All eleven older reference URLs in lib/media.ts remain pending, commercial rights unverified, and design-reference-only.

## Existing supplied reference records
| Name | Dimensions (recorded, not independently measured) | Intended slot | Status |
|---|---:|---|---|
| hero-image | 1344 × 896 | hero-bowl reference | Pending |
| berbere-1 | 800 × 800 | berbere primary | Pending |
| mitmita-1 | 480 × 480 | mitmita primary | Pending |
| shiro-1 | 1600 × 1600 | shiro primary | Pending |
| bula-1 | 1440 × 1920 | bula primary | Pending |
| beso-1 | 1600 × 1600 | besso primary | Pending |
| koseret-1 | 480 × 320 | koseret-powder primary | Pending |
| senafich-1 | 667 × 667 | senafich primary | Pending |
| abish-1 | 1100 × 1100 | abish primary | Pending |
| origin-image | 1785 × 1305 | origins | Pending |
| global-market | 602 × 600 | global markets concept (illustration, not photo) | Pending |

Original URLs, alt, focal point and unverified credit are recorded in lib/media.ts. These URLs are not proof of a license or company ownership; no external photo is approved by this takeover.

## Required media slots
- branding and favicon: original transparent full-wordmark MEBAA PNG now supplied and registered; dedicated small icon derivatives remain future work.
- hero-bowl: rights-cleared bowl/platter photograph with Shiro, Berbere, Mitmita, chili, chickpeas, herbs; target landscape high resolution, composition approved. Missing.
- heroIngredientAssets: shiro, berbere, mitmita, chili-peppers, chickpeas, herb-leaves. Separate transparent photo cutouts or later licensed models, no AI photos. All empty.
- Products: all eight primary photographs now supplied and registered, with 4:3 card/related frames and uncropped main/zoom views; close-ups and packaging still absent. Confirm Abish description, ingredient/allergen/spec data with owner.
- editorialAssets: origins, origin-story, about, processing, packaging, quality, global-markets, partnership, contact, journal. Distinct genuine imagery; actual facility photos must be company verified. All empty. Home origins currently uses generic company slot.
- journalAssets: ethiopian-spices, farm-to-global-markets, versatility-of-shiro. Rights-cleared article imagery. All empty.
- Future motion: licensed models or approved original 3D work for ingredients, packaging, globe and suitable 360 views; no actual 3D currently.

## Approval record template
For each asset record: unique ID, slot/product/role, original source URL or owner-supplied file, rights holder, license text/link and permission evidence, commercial use/derivatives/attribution terms, credit, real-photo verification, approved-by/date, status, stored path/host, width/height, alt, focal point, fallback, crop guidance and file checksum. Do not commit private license evidence or credentials to a public repository; store securely and reference approved records. Only approved assets render. Verify actual file, dimensions, responsive crop, fallback and source rights before publication.

## Sourcing update — 2026-11-30
See [PHOTO_SOURCING.md](PHOTO_SOURCING.md) for source-page license research, pending editorial candidates and the original-photo shot list. No image has been activated or approved in this step.

## Owner-uploaded assets integrated — 2026-11-30

Authorization evidence: the project owner's instruction to integrate the uploaded real product photos and original MEBAA logo in this website. Source/credit is recorded as owner-uploaded / supplied by MEBAA; permission is recorded as owner-authorized website use. No photographer identity, exclusive ownership or broader redistribution license is inferred. The earlier external reference records have not been promoted or downloaded.

All files are actual PNGs, verified by their signatures and intrinsic dimensions. The requested `.png` destination list was followed despite the later `.jpg` mapping examples; no lossy conversion or misleading extension rename was performed. The three differently named/nested source uploads were copied to canonical paths, byte-for-byte, and original uploads were preserved locally.

| Product / role | Canonical public path | Dimensions | Focal point (x%, y%) |
|---|---|---:|---|
| Original logo | `/media/branding/mebaa-logo.png` | 2172 × 724 | 50, 50 |
| Abish | `/media/products/abish.png` | 1100 × 1100 | 64, 48 |
| Senafich | `/media/products/senafich.png` | 667 × 668 | 50, 50 |
| Koseret Powder | `/media/products/koseret.png` | 480 × 320 | 50, 50 |
| Bula | `/media/products/bula.png` | 1440 × 1440 | 50, 52 |
| Shiro | `/media/products/shiro.png` | 1667 × 1667 | 50, 60 |
| Mitmita | `/media/products/mitmita.png` | 480 × 534 | 67, 49 |
| Berbere | `/media/products/berbere.png` | 800 × 800 | 50, 50 |
| Besso | `/media/products/besso.png` | 2048 × 2048 | 50, 54 |

Configuration: `lib/media.ts` (`mebaaLogo`, `productPhotoAssets`, `mediaAssets`) and `lib/content.ts` (each product's `images`). Alt text describes the actual image contents. Koseret's supplied photograph depicts dried leaves, not powder; the owner's explicit mapping is retained and the alt text does not misdescribe it. Koseret and Mitmita are low-resolution originals; Next Image cannot restore missing source detail.

The logo already contains transparent pixels (corner alpha 0) and an RGBA channel; its apparent black background in some viewers is not part of the image. No background removal, recoloring, AI generation or artwork reconstruction was performed. `includesWordmark: true` suppresses the CSS mark/text duplication. A small white backing on the existing green footer keeps the dark-green original wordmark legible without changing footer color. Header, footer and admin previews share the logo component; icons and Open Graph/Twitter metadata reference the original logo. The final public origin for absolute social URLs still depends on production domain configuration; no domain was invented here.

Uploaded file SHA-256 checksums:

```text
mebaa-logo.png  5e7b1ca8b022d6f8cbb86734b3bbe201410eb5c7ba578ed8d5fc2dc713c8ad87
abish.png       bf10180f4319a4738a431bffbbab357321ba8598424f364f47c6b998a27e45ed
senafich.png    4ae3797b32327068f4d17f74ba2ffc925d1f3ce8a69352d1b9db5f03a1c9004b
koseret.png     ae919b940b794c7634e586ab73d0f94a55063e0789bb4e57c60beb4b7ad6e8fc
bula.png        5f0352c1b592f58eb804b21c0d8b247de8df77e64690fc06e6681d94e42aa655
shiro.png       d749f07a3aeb14a39be2a44fb54947ede5395d68d305c66dcbd276081abed3cd
mitmita.png     9963996444c8e4bde09a38ebd4313071173cedcf4212d9308e3f0f27f73e230e
berbere.png     bf14d274cae29046c4d56db96b1c592a18d1ed5d5f9f85a7f1acd2bbb5d4b98d
besso.png       1d1f07b74c62a6d5bfdced11486b938d4dcc1130aa3530c29972c022b01fe5ae
```

## Interim hero use
The existing approved local Shiro, Berbere and Mitmita photos are reused in an editorial hero composition and decorative circular photo accents; no new image files or external references are activated. Keep the dedicated hero-bowl and six ingredient slots empty until actual approved assets exist. A supplied approved bowl supersedes the interim composition; only approved ingredient layers animate over it. The current treatment is 2D.

## Editorial photo integration — 2026-11-30
Eight visually inspected, commercially reusable Wikimedia Commons images are registered in lib/editorial-sources.ts. Credits, source and license links are public at /photo-credits. All ten editorial slots and three journal slots now have configured photos and approved product-image fallbacks; contextual editorial photos are not representations of MEBAA operations. The owner requested internet sourcing and integration. This environment cannot download image binaries (DNS blocked), so curated, exact Wikimedia preview URLs are used temporarily, with direct unoptimized rendering and no-referrer. This is a deviation from local-storage preference, not a claim that files were downloaded. Run node --experimental-strip-types scripts/cache-editorial-photos.mjs on a connected machine to cache reviewed JPEGs locally and switch configuration; review before committing. No pending old reference URLs approved. Actual company facilities and isolated ingredients remain unavailable.

The hero includes original procedural 3D artwork (lib/hero-scene.ts), no third-party models or generated photographs. The generic spice-bowls editorial fallback is Perennis / CC BY-SA 4.0, credited in the hero and at /photo-credits. Actual MEBAA bowl photography and separate transparent ingredient photos are still pending and may be replaced later.

Phase 3C/3D adds original code-generated schematic geography and a six-face CSS 3D carton concept reusing the approved logo. No third-party geographic dataset, model file, generated photography or new external source is used. Globe silhouettes are approximate, not boundary or navigation data. Carton dimensions and handling artwork are illustrative, not final company specifications.
