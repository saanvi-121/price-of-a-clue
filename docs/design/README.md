# The Price of a Clue · D04

**Approved identity** · [Play the React build](http://127.0.0.1:4196/) · [Open the seed 26 challenge](http://127.0.0.1:4196/?v=1&level=second_clue&seed=26)

D01 was approved with two changes. Use dark botanical leather throughout the interface and make its fine grain perceptible. No theme toggle or system preference switches the palette. Ivory is reserved for physical objects, evidence sheets and the dealer’s worked example.

Use `npm --prefix web run build` followed by `npm --prefix web run preview -- --host 127.0.0.1 --port 4196 --strictPort` to serve the built app locally. The React application uses fresh rounds, existing challenge links and browser-local progress. The isolated study on port 4190 remains a separate design reference.

## RC2 landing-page communication

The original cover, typography, artwork and chapter index remain in place. Play with clues and Start practice are still direct actions. Learn about the experiment moves keyboard focus to the premise without drawing a seed or recording progress. From there, read the four stages, compare a good choice with a lucky outcome, or expand the math and simulation assumptions. Future verified methodology and source links belong in the assumptions disclosure. No placeholder links are displayed.

The D04 captures below show the earlier copy. Local RC2 review captures stay under `screens/rc2-*.png`. The [gallery](../gallery/README.md) includes the approved RC2 cover and selected D04 captures. See [license scope and media credits](../../LICENSE-SCOPE.md).

## Production review

1. Check the cover, then use **Start practice**. Complete a round. Open **Progress** to check that the practice score is separate from first attempts.
2. Open **Chapters**. Inspect the four chapters and dismiss with Escape. In the local T21 build, open Research Laboratory below Progress records.
3. Follow the seed 26 link. Open **All 1,000 orders**. Tap the first clue twice quickly. Break the seal with Enter or choose Skip reveal. One ivory result should appear with 3 points paid. Return to the round. Progress can open and close without discarding the evidence.
4. Choose A and compare the markets. Four wins and six losses give zero gross points. Look for −3 net, +57 in B with the same fee and 0.00 expected points forgone.
5. Replay and buy both clues. Check the 4-point total. Repeat on a narrow phone with the operating system in light mode.

### Production captures

See the [final D04 screenshots](#current-production-screenshots). Earlier D01–D03 review captures remain local under `docs/design/screens/`. They contain technical examples only.

## Visual system

Greek construction diagrams supply the geometry. Victorian field notes supply the ruled columns, specimen labels and pressed botanical corners. Keep white space around the instruments. Only touchable objects have painted depth. Use fine paper grain, engraved lines on diagrams and square edges on documents.

The seal centers an equilateral triangle, its incircle and three bisectors inside a graduated rim. A four-point star marks their intersection. Use the complete mark on the masthead and drawer. The wax carries just the triangle. Keep ornament outside the reading path. The game title is the only masthead name.

### Colour

[Production tokens](../../web/src/index.css) define the only palette. A static 576 × 576 px seamless WebP mixes irregular, lightly embossed grain with the botanical base using overlay blending. The image is rendered behind content. The paper uses a separate soft-light SVG grain. Neither texture uses an animation, gradient, runtime script or external network request.

| Token | Colour | Role |
|---|---|---|
| --leather | #0C2622 | Page and drawer base |
| --paper | #F8F4E8 | Physical evidence and example sheets |
| --green | #103831 | Text on ivory |
| --surface | #15332E | Panels and expanded order history |
| --tint | #1B3E35 | Secondary button and offer hover |
| --ink | #F6F0DF | Headings and links |
| --body | #EAE5D8 | Reading text |
| --quiet | #C2CBBF | Secondary text |
| --metal | #DEC48A | Captions and hover |
| --ornament | #C3A56A | Decorative accents only |
| --line | #54665A | Nonessential rules |
| --border | #AEB9A6 | Control boundaries |
| --action | #E2CB96 | Primary fill |
| --on-action | #102E28 | Primary text |
| --focus | #EFD693 | 3 px keyboard ring |
| --win | #AADDBA | Reserved for wins with an explicit label |
| --loss | #F6F0DF | Neutral result text with an explicit label |

Print outcomes and amounts with words and numbers. Brass rules are ornamental. At 1440 px a 48 × 960 px strip of unobstructed leather gave minimum contrast ratios of 6.78 to 1 for brass text and 6.90 to 1 for secondary text. This sample does not cover every pixel, device or viewing condition.

### Type, spacing and layout

- Instrument Serif regular sets the title, chapter names and headings. Reserve italic for a few words. The cover reaches 158 px on desktop and scales to 76 px on phones. Chapter headings span 40–90 px and section headings 30–48 px.
- DM Sans sets explanations and controls at 16–17 px with generous body leading. Space Mono sets calculations, aligned values, signed scores and small archive labels. Keep equations as selectable text. Round expected values to two places only for display.
- Space steps are 4, 8, 16, 24, 32 and 48 px. Column gaps flex from 24 to 64 px. Page insets run from 16 to 112 px within a 1510 px maximum. Buttons use a 3 px radius and 46 px minimum target height.
- At 1440 use paired columns. Tighten controls at 1060 and stack arena and review at 900, where the chapter index also becomes two columns. At 768 keep both dossiers together. At 740 and below put the question before the illustration. At 320 and 375 keep commitment actions side by side. The contents dialog scrolls within the dynamic viewport. No fixed action bar.

## Interaction contract

- The masthead opens a native contents dialog with Prologue: The Dealer and chapters I–IV. Progress takes the player to their records at home or opens them over the current round. Escape dismisses the drawer. Choosing the active chapter keeps the round intact.
- Both dossiers share identical art and controls, independent of market identity or future trades. Keep all 1,000 directions in a disclosure. Only the public player view supplies evidence.
- Only the reducer accepts purchases. The paid row stays in place. The first envelope opens by tap, click or keyboard. Skip shows the evidence immediately. Escape returns to the paid evidence. The first animation lasts about 660 ms and later documents appear in 180 ms. Reduced motion and unsupported dialogs show evidence inline.
- The modal guard prevents another pointer activation within 24 pixels and 400 ms of a purchase or reveal control. Reduced motion keeps the original inline receipt and step protections so a new offer remains usable after scrolling.
- Decision quality uses the audit of evidence available at each step. Expand Review each choice and Show the math for actions, ties, information value, fees and expected points forgone. The reconciliation separates clue and trade surprise from the decision grade. Computations retain full precision. Displayed amounts are rounded.
- The settlement ledger shows gross trading profit, fees, net, individual trades, market identities and purchased evidence. The replay slider compares cumulative net points on a fixed scale using the original trade rows and identical fees. Signed labels, accessible slider values and tables accompany the bars. Each strategy pays for its own evidence.

## Asset manifest

| Files | Origin and license | Status |
|---|---|---|
| [Seal](art/seal.svg), [corner](art/corner.svg), [grain](art/grain.svg) | Original project SVG geometry, engraved plant paths and procedural texture. No external artwork or separate license attached. | Approved and copied into web/public/art |
| [Cards](art/cards.png), [folder](art/folder.png), [letter](art/letter.png) | Original transparent images generated for D01 with OpenAI image generation. No third-party source art or separate stock license. Retain generation provenance for release review. | Approved masters. Production uses WebP exports in web/public/art, including letter.webp and the larger envelope.webp for the reveal. |
| [Leather](art/leather.webp) | Original procedurally drawn texture for D02. No third-party source or separate license. | Static production and study texture, approximately 104 KB |
| fonts/instrument.woff2 and instrument-italic.woff2 | Instrument Serif Project Authors via Google Fonts · [SIL OFL 1.1](fonts/instrumentserif-OFL.txt) | Existing local regular and italic faces, retained |
| fonts/dm-sans.woff2 | DM Sans Project Authors via Google Fonts · [SIL OFL 1.1](fonts/dmsans-OFL.txt) | Existing local variable face, retained |
| fonts/space-mono.woff2 | Space Mono Project Authors via Google Fonts · [SIL OFL 1.1](fonts/spacemono-OFL.txt) | Existing local regular face, retained |
| screens/*.png | Local captures of both project studies. Underlying artwork and font terms apply. | Historical review captures are kept locally. The D04 subdirectory contains production captures. The previous original project illustration is archived as [before-market-study.svg](screens/before-market-study.svg). |
| runtime/game.js | Generated from the project's existing TypeScript via bridge.ts and installed Vite. | Preview only. Refresh if the source changes. |

The four WOFF2 files and three OFL licenses are copied unchanged to web/public/fonts. Only the isolated study uses temporary records and a sample practice question.

The large seal interaction uses a 960 × 640 WebP export of the approved D01 letter artwork. The smaller export remains on the purchase control.

### Sound and provenance

Original instrumental piano and a studio effects recording were generated for this project with OpenAI Sound during D03. No third-party music, samples or stock recording licenses were used. The generated files carry no separate open-source license. Original WAVs and matching continuation files remain outside version control in the ignored private folder.

| Local asset under web/public/audio | Source and preparation |
|---|---|
| piano.m4a | First 32 seconds of a 36-second solo piano take, level adjusted and faded, mono AAC |
| wax.wav | Brittle snap from the effects recording, 0.26 s |
| paper.wav | Unfolding paper, 0.66 s |
| turn.wav | Page turn, 0.46 s |
| chime.wav | Neutral bell, 0.95 s, identical across scored outcomes |

The four effects are trimmed, faded mono WAVs at 24 kHz. All five files total about 272 KiB and load on demand. Sound starts off. Music and effects have independent switches and volumes plus master mute. Preferences use price-of-a-clue.audio.v1 when local storage permits. Restored music waits for interaction. Hidden tabs pause playback. Browser restrictions or unavailable audio leave the game playable.

### D03 verification

761 tests passed, including 754 baseline tests. Python reference verification, lint, production build and 96 responsive Chrome checks passed. Another 52 double-tap checks covered animated and reduced-motion paths. Physical devices, screen readers, listening balance and uncoached playtesting remain manual checks. See [progress](../../PROGRESS.md) for coverage.

## Running the isolated preview

With the locked web dependencies available, first run `node docs/design/prepare.mjs` to generate the ignored study bundle. From the repository root run `python3 -m http.server 4190 --bind 127.0.0.1 --directory docs/design`. Open the [isolated design study](http://127.0.0.1:4190/) over HTTP for module loading. No install is required. To refresh the existing preview bundle with the project's installed tooling run `node docs/design/prepare.mjs`.

Chapter III uses seed 26. The other chapters use seed 0. Each entry starts a specimen round. These choices make comparisons repeatable. The preview reads no production progress and writes nothing to production. Technical checks and pending device checks are in [PROGRESS.md](../../PROGRESS.md).

## D04 · Final acceptance record

**D01–D04 technically complete. Approved visual identity frozen.** Keep the single dark palette, static leather and paper grain, original seal, engraved ornament, three typefaces and paired dossiers. Changes during the audit were limited to the two responsive corrections below.

### Browser regression checks

1. At 568 × 320 with motion enabled, buy the first clue. The prior centered envelope scrolled its cost and Skip action off screen. Short landscape screens now place the receipt beside the envelope. Both the sealed and opened dialogs fit without vertical scrolling at this size. Check Enter on the seal and Escape back to the paid evidence.
2. At 320, 375, 568, 768, 1024 and 1440 px, settle a round. Starting from Back to start, press Tab twice. Review each choice and the trade disclosure must receive visible focus in that order without jumping back up the page. The narrow layout now places the review disclosure immediately after the grade.

Chrome passed 156 screen checks including practice, chapters, history, invitations, both evidence paths, results, strategy tables, replay, sound and progress. No missing control names in the inspected accessibility trees, document overflow, HTTP failures or console errors were reported. Controls were checked against 44 px targets, including the clickable labels around audio checkboxes. The replay slider gives a text equivalent for each cumulative point, with signed values and a separate trade table. The prior sampled contrast check still applies to the unchanged tokens. At the brightest sampled leather background, brass text exceeded 6.7 to 1. Colour is supplemented by explicit outcomes and signed scores.

### Production performance and provenance

| Production asset | Measured size |
|---|---:|
| JavaScript | 258.29 kB, 81.33 kB gzip |
| CSS | 24.07 kB, 6.89 kB gzip |
| Cover cards | 527 kB |
| Large envelope | 277 kB |
| Leather texture | 106 kB |
| Folder and small envelope | 58 and 15 kB |
| Four local font files | 77 kB combined |

Cache-disabled Chrome resource entries totaled approximately 799 kB on the cover and 329 kB on direct challenge entry, excluding navigation. The landing page requested no gameplay images or audio. Sound loaded on demand. In a short load sample at five widths the cover had no measured layout shifts. One direct challenge at 768 px recorded a shift of about 0.0054. These are local samples, not field performance measurements. No asset changes were warranted.

The deployed-format font files and all three OFL notices match the design originals byte for byte. The artwork and original Sound exports are covered by the asset manifest above. No new third-party assets or licensing terms were introduced. Screenshots are local captures with the same underlying asset terms.

### Current production screenshots

[Desktop cover](screens/d04/home-1440.png) · [Mobile arena](screens/d04/arena-375.png) · [Short landscape envelope](screens/d04/sealed-568.png) · [Mobile review](screens/d04/results-375.png) · [Desktop replay](screens/d04/parallel-1440.png)

All 761 tests, Python verification, lint and build passed. See [PROGRESS.md](../../PROGRESS.md) for the integrity checks. Physical phones, real screen readers, listening comfort and human playtesting remain pending. T19 passed locally. T20 and T21 have not started.


## T21 · Research Laboratory

[Desktop comparison](../gallery/lab-1440.png) · [Mobile Unlock](../gallery/lab-unlock-375.png) · [Local preview](http://127.0.0.1:4211/#lab)

The landing page offers an unscored study after the experiment explanation. The drawer keeps the four Roman-numbered chapters intact. Selecting the laboratory from a round hides that round while keeping its state mounted. Return to round restores it. Opening a v1 challenge directly still starts unplayed. The lab has no seed, history store or custom share format.

The existing leather, brass rules, serif headings and monospaced figures continue into a parameter column and a prediction or results panel. Below 811 px the columns stack. Native sliders, a chapter selector and labelled radio buttons support keyboard use. Reveal focuses the return heading. Adjusting a setting hides stale results. Best and tied rows have explicit labels. Bars share a zero baseline and a common scale within each experiment. The numerical table supplies the same information without colour or graphics.

Read the conditional recommendations only if the first clue is bought. Show the math expands the assumptions and exact formulas. See the [model notes](../../README.md#research-laboratory). The captures are genuine local production builds, outside the MIT grant as described in the [license scope](../../LICENSE-SCOPE.md). No deployment or new assets in the game.
