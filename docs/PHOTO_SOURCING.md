# Phase 2C — Photography sourcing and approval

Reviewed 2026-11-30. The owner's white canvas and forest-green footer remain approved. The eleven supplied reference images in lib/media.ts are still pending; their hosting URLs are not copyright permission. This sourcing step does not activate images, change the website, or deploy.

## Open-license candidates for owner review

These source pages identify photographs and license terms. They have not been visually quality-checked in a browser or downloaded in this pass. Do not treat them as photos of MEBAA products, facilities, or suppliers. All candidates remain pending owner visual approval and final provenance/file verification. Dimensions are those recorded by the source.

| ID | Source / author | License | Original size | Proposed use and limitation |
|---|---|---|---|---|
| origins-01 | [Beautiful green farm land in Eastern Ethiopia](https://commons.wikimedia.org/wiki/File:Beautiful_green_farm_land_in_Eastern_Ethiopia.jpg) — Lemazelalem3 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 5312 × 2988 | General Ethiopian landscape, Our Origins; not a verified MEBAA farm |
| journal-01 | [Mitmita being made in mortar and pestle](https://commons.wikimedia.org/wiki/File:Mitmita_being_made_in_mortar_and_pestle.jpg) — Caffe Vita | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | 3648 × 2736 | Ethiopian spice preparation editorial, not a MEBAA product shot or processing facility |
| journal-02 | [BerbereOtherIngredients](https://commons.wikimedia.org/wiki/File:BerbereOtherIngredients.JPG) — Joe Castleman (Gyrofrog) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | 2592 × 1944 | General ingredient story; not the company's recipe or formulation |
| reference-berbere | [Berbere Ethiopien](https://commons.wikimedia.org/wiki/File:Berbere_Ethiopien.jpg) — Kamava1971 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 1280 × 1023 | Reference for Ethiopian spice; inspect styling and identity; not a MEBAA catalog photo |
| reference-chickpeas | [Chickpeas from Ethiopia in a palm](https://commons.wikimedia.org/wiki/File:Chickpeas_from_Ethiopia_in_a_palm.png) — Melat30 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 330 × 513 | Ingredient editorial reference only; too small for hero, not transparent or isolated |
 
CC BY and BY-SA permit commercial use subject to their terms, including attribution, license link, change notice, and (BY-SA) compatible licensing for adaptations. Before use, implement visible credits with working source/license links, avoid suggesting photographer endorsement, and retain license metadata. Do not copy competitor shop images. Do not use AI images, generic spices mislabeled as Ethiopian products, cooked dishes in place of dry flour, or unverified facilities.

## Owner photography: priority shot list

Recommended first batch: 10 files (original logo, one hero composition, eight primary product photographs). Second batch: six separate ingredient cutouts, closeups, packaging, company and processing photos. Use actual MEBAA products. Owner confirms ownership or photographer's commercial permission.

| Slot | Suggested filename | Target capture / style |
|---|---|---|
| branding | mebaa-logo.svg or mebaa-logo.png | Original full logo or symbol, transparent; confirm wordmark and dark-background variant |
| hero-bowl | hero-bowl.jpg | Landscape >= 2400 × 1800, big wooden platter with distinct small bowls of Shiro, Berbere, Mitmita, dried red chili, chickpeas, herb leaves and Ethiopian woven textile. Soft warm daylight, cream backdrop. 35–45 degree angle or overhead. Keep the full bowl in frame, no text, no website screenshot. |
| berbere | berbere.jpg | Actual red spice powder |
| mitmita | mitmita.jpg | Actual mitmita powder |
| shiro | shiro.jpg | Actual dry shiro flour |
| bula | bula.jpg | Actual dry bula powder |
| besso | besso.jpg | Actual roasted barley flour |
| koseret-powder | koseret-powder.jpg | Actual ground herb (not whole leaves as substitute) |
| senafich | senafich.jpg | Actual mustard powder |
| abish | abish.jpg | Actual product; confirm whether fenugreek powder or blend |
 
For all eight catalog photographs use same bowl, camera angle, focal distance, neutral cream/white backdrop and diffuse light, no filters. Aim for landscape 4:3 at least 1600 × 1200. Leave margin around the bowl. Capture close-up and labeled package separately if available. Smartphone daylight photography is acceptable. Keep original files until optimized copies are made.

Six future falling-ingredient assets: shiro, berbere, mitmita, chili-peppers, chickpeas, herb-leaves. Photograph separately on a contrasting plain backdrop, then remove background without generating new content; export transparent PNG/WebP, ideally >= 800 pixels on longest edge. These will support layered 2D motion first; actual 3D is a separate milestone.

## Integration sequence
1. Owner supplies original logo and photographs or approves specific external candidates after review. Record rights holder, license, source, permission, approval date and scope.
2. Verify file content, dimensions, product identity, alpha channel where needed, and focal points. Optimize derivatives; record changes. Store public assets under public/media/branding, public/media/hero, public/media/products or approved controlled storage.
3. Register files in lib/media.ts (brand, hero, ingredients, editorial, journal) and lib/content.ts (ProductImage arrays with kind product/packaging/ingredient), using actual dimensions and approved metadata. Do not activate a missing file.
4. Render attribution with links and changes where required; review hero composition and responsive crop with actual image. Check logo variants, product galleries, all public pages and image error fallbacks. Run full test suite, typecheck, production build and responsive browser QA.
5. Commit verified files only to the existing feature branch. No main merge/public deployment without approval. 

No exact commercially cleared hero composition or coherent eight-product set was found during this search. No standalone owner-approved original logo was established. The preferred approach is an original MEBAA photo session for the hero and catalog rather than mixing unrelated stock images.
