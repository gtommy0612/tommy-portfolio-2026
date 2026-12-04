# Homepage image sources

Every image here is a crop of an existing case-study image. Nothing is generated or stock.

| File | Cropped from | Crop (x, y, w, h in source px) |
|---|---|---|
| bid-application-card.png | ../us-state-gov-ai-bid-prototype/cover.png | 272, 446, 393, 471 (scaled to 584 × 700) |
| records-button-states.png | ../us-state-gov-public-records-redesign/rwd-wcag-design-system.png | 160, 1081, 1021, 661 (scaled to 900 wide) |
| records-contrast-check.png | ../us-state-gov-public-records-redesign/rwd-wcag-design-system.png | 160, 175, 1021, 661 (scaled to 900 wide) |

The hero chips and the Selected work tiles use the case-study images directly.

## Case-study images

| File | Source | De-identified |
|---|---|---|
| ../us-state-gov-public-records-redesign/mobile-before-after.webp | Tommy's before/after composite (old site at 320px in DevTools; new phone layout), 2000 × 1125 | Tommy de-identified it before export: old site in greyscale, with the seal, state and agency names, notice text, body copy and footer links blurred or masked |
| ../us-state-gov-ai-bid-prototype/design-tokens.svg | Drawn from the demo page's own token block (us-state-gov-ai-bid-prototype-demo.html), whose colours were sampled from the recorded prototype clips. Not the bid's original token file, which is not available. The right panel's field and button are redrawn at 1.5× from those values | No brand or client names; form text is placeholder ("First name", "Jane", "Submit") |
| ../us-state-gov-ai-bid-prototype/design-flow.svg | Redrawn from Tommy's Applicant workflow diagram for the bid, simplified to four steps at Tommy's direction (new application; personal details and, if any, a course record; agree and sign; submit to the sheriff) | No state, agency, system or company names and no logos |
| ../us-state-gov-public-records-redesign/card-desktop.jpg | Work card screen, matching the case-study cover (cover.png): dashboard-after.webp cropped 1960 × 1225 at 20, 0 (16:10, ends above the footer bar so no sliver of it shows), scaled to 1224 × 765 | Demo data only (Tommy Chi as the signed-in user, Grid Cell placeholders) |
| ../us-state-gov-ai-bid-prototype/card-desktop.jpg | Work card screen, from the case-study Step 2 image (step-2-sheriff.jpg, Sheriff Pending Review list, 1600 × 832): kept whole, mouse cursor painted out, page's own white background extended at the bottom to 1600 × 1000 (16:10), so no navbar or content is cropped | Demo data only (Sheriff Tom, John Doe, Kevin Tsai, #ID Number, County Name) |
| ../us-state-gov-public-records-redesign/card-mockup.webp | Work card mockup, from Tommy's transparent laptop + phone composite of the redesigned dashboard (2000 × 1125, supplied 2026-12-05, same screens as cover.png), trimmed to its alpha bounds, 1306 × 884 | Demo data only (Tommy Chi as the signed-in user, Grid Cell placeholders) |
| ../us-state-gov-public-records-redesign/card-phone.jpg | Work card phone, matching the case-study cover: the phone screen of cover.png, crop 2230, 917, 494 × 1000 (below the notch, inside the rounded corners) | Demo data only |
| ../us-state-gov-ai-bid-prototype/step-1-applicant.jpg, step-3-instructor.jpg | Tommy's prototype screenshots (2026-12-04): Applicant New Application, Basic Information; Instructor Add Course dialog. Scaled to 832 high and centre-cropped to 1600 × 832 to match the other step posters. Used as video posters on the case study and as Step 1 and Step 3 images on services/work | Demo data only (John Doe, example@sample.com, Instructor Tom, Sheriff Tom, #Card Number) |
| ../us-state-gov-ai-bid-prototype/hero.png | Bid cover composite, 2880 x 1620 transparent: Sheriff payment/card issuance screen behind, Applicant application page in front, in plain browser frames. Built from Tommy's prototype screen exports; used by the case-study hero, the homepage Selected work tile, and the services Work card (media.mockup) | Demo data only (John Doe, Sheriff Tom, #ID Number placeholders) |

## Demo page

| File | Source | De-identified |
|---|---|---|
| ../../us-state-gov-ai-bid-prototype-demo.html | Applicant flow only, rebuilt for the portfolio from the Applicant walkthrough clip and the Step 1 flow (layout, labels, colours sampled from the clip frames). Not the original prototype code. Happy path only. Embedded in Step 3 with ?embed, which hides the demo's own top bar | "State Agency Portal" as in the clips; sample applicant "Jane Doe"; generic course names; nothing stored or sent |

## Freelance work images (assets/work/)

Screenshots of the live sites, captured 2026-12-02 with headless Chrome (desktop 1440 × 900 at 1×; mobile 390 × 844 at 2× with an iPhone user agent). Tommy designed these sites (UI/UX, 2024; all three built by Flowtura; all three pages list the role as UI/UX design only and do not name Flowtura, per Tommy 2026-12-04); the live sites may have been updated by the client since. Full-page captures are kept outside the site in `Annual Progress/03_Resume_and_Portfolio/Site_Archive_2026-12-02/`.

| File | Source | Crop |
|---|---|---|
| ../work/ace-dental/cover.jpg | Screenshot of https://acedental.hk/ desktop first screen (hero slide 1, 隱形牙箍), supplied by Tommy 2026-12-04, 2000 × 981, converted from WebP to JPEG q85; replaces the 2026-12-02 headless capture | none |
| ../work/ace-dental/card.jpg | Work card screen: the 2026-12-02 headless capture of https://acedental.hk/ desktop first screen (1440 × 900, same 隱形牙箍 slide). Cut at the bottom of the hero so the next section's beige strip is gone, and trimmed at the sides back to 16:10 | 28, 0, 1384, 865 |
| ../work/ace-dental/card-phone.jpg | Work card phone: ~/Desktop/dental_mobile.png (mobile full page, 641 wide, supplied by Tommy 2026-12-04): header, hero and the 關於我們 title, ending in the gap above the paragraph. Columns 618+ are an empty gutter and are left out. **Hero drawn taller (2026-12-04)**, at Tommy's request, so the phone matches card.jpg and shows only header + hero: the 關於我們 strip below the hero (rows 1118+) is left out, and the hero (rows 168–1117) fills to the bottom by stretching two text-free photo bands, rows 168–267 to 210 tall and rows 1078–1117 to 149 tall; text, buttons and dots are unchanged. The case study has no mobile shot: the mobile layout only stacks the desktop sections (removed 2026-12-04) | composite, 617 × 1337 |
| ../work/ace-dental/about.jpg | ~/Desktop/dental_desktop.png (full-page capture of acedental.hk desktop, 2940 wide at 2×, supplied by Tommy 2026-12-04) | 1, 1448, 2939, 1116, scaled to 2000 wide |
| ../work/ace-dental/services.jpg | ~/Desktop/dental_desktop.png (same capture) | 1, 2570, 2939, 1442, scaled to 2000 wide |
| ../work/ace-dental/hours.jpg | ~/Desktop/dental_desktop.png (same capture) | 1, 5218, 2939, 982, scaled to 2000 wide |
| ../work/ace-dental/faq.jpg | ~/Desktop/dental_desktop.png (same capture) | 1, 7710, 2939, 1978, scaled to 2000 wide |
| ../work/cuhk-innoport/cover.jpg | https://innoport.cuhk.edu.hk/ desktop, first screen | none |
| ../work/cuhk-innoport/mobile.jpg | Work card phone: a phone screenshot of https://innoport.cuhk.edu.hk/ (632 × 1262: header, video frame with people at desks, INNOPORT IS block, the top of Latest News) supplied by Tommy in chat 2026-12-04, used as is at Tommy's request (no crop, no extension; about 1:2, a little shorter than 9:19.5). The case study has no mobile shot (removed 2026-12-04) | none |
| ../work/cuhk-innoport/discover.jpg | innoport.cuhk.edu.hk desktop full page | 0, 990, 1440, 710 |
| ../work/cuhk-innoport/community.jpg | innoport.cuhk.edu.hk desktop full page | 0, 2620, 1440, 680 |
| ../work/bford-school/cover.jpg | ~/Desktop/school_desktop.png (desktop full page, 2940 wide at 2×, supplied by Tommy 2026-12-04): header and verse strip (rows 0–305) above the hero slot. **The hero is not the live page as is**, at Tommy's request (2026-12-04): its photo is ~/Desktop/photo-1574305679704-747181205b5e.avif (stock photo, 1738 × 1160; the file name matches Unsplash's CDN pattern, licence not yet checked), not the school's; the slide's caption box and 第二十四屆 校運會 text are left out; and the hero is drawn 1532 tall instead of the live 1241 so the image fills 16:10 (2940 × 1838) with no white strip below. Photo scaled to 2940 wide, rows 215–1747. The slider arrows are lifted from the capture as alpha mattes and kept vertically centred; the five 20px dots are redrawn 51px above the hero bottom as live, the fourth in (59,180,225). Scaled to 2000 × 1250. The case page alt text says the photo is illustrative | composite |
| ../work/bford-school/card-phone.jpg | Work card phone: two phone screenshots supplied by Tommy 2026-12-04, kept as ~/Desktop/school_mobile_screen1.webp (first screen, 638 × 1284) and school_mobile_screen2.webp (eClass panel, 628 × 1288). Rows 0–1249 of screen1 stitched to screen2 from row 502 (screen2 sits 748px lower and 2px left; the seam is invisible), ending in the 6px gap under the 登入 button, then trimmed to 630 × 1366 (9:19.5), x 4–633. The grey browser band and screen2's 1px top line are left out. **The hero is not the live page**: at Tommy's request its photo is the same stock photo as cover.jpg (cover-fitted, centred), with no caption box. Since 2026-12-04 the hero is drawn from row 281 to the image bottom (1085 tall instead of the live 448) so the phone matches cover.jpg and shows only header + hero; the eClass panel is no longer in view. The arrows (black 5px chevrons) are redrawn at the hero's vertical centre and the five 20px dots (4th in (65,177,219)) 41px above its bottom, as measured on the capture. At Tommy's request (2026-12-04) the header band (rows 0–179) is white, as on desktop, instead of the capture's light blue (each channel scaled so the band colour maps to white; the logo and menu keep their tone), and the verse strip (rows 180–280) is rebuilt from the desktop capture ~/Desktop/school_desktop.png (rows 198–305, x 0–699, scaled 0.9) because the phone capture's marquee text overlapped itself; it now reads 「你們該如天主所揀選的，所愛的聖者，穿… cut at the right edge as a scrolling marquee | composite |
| ../work/bford-school/news.jpg | ~/Desktop/school_desktop.png (desktop full page, 2940 wide at 2×, supplied by Tommy 2026-12-04): header and verse strip (0, 0, 2940, 306) stacked on the news/eClass section (0, 1591, 2940, 1532), ending on the line between two news rows so no half row shows. 2000 × 1250. The hero photo is left out. Chosen by Tommy 2026-12-04 for the 畫面 news shot | composite |

福德學校: never show a student's face. Blur every face in a crop that includes the hero slider (done on cover.jpg); never use 相片集.

## Work card scene photo

| File | Source | Licence |
|---|---|---|
| ../work/_scene/scene.webp | (pending: Tommy to supply or approve a photo) | (pending) |

The only non-work image on the site: a blurred backdrop for the services Work card, never shown as work (see CLAUDE.md).
