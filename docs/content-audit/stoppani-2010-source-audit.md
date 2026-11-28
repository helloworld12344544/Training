# Stoppani source audit — edition 2010

Branch: `content/stoppani-calf-exercises-v0.1`

## Source identity
- Jim Stoppani, *Мышцы и сила. Большая энциклопедия*.
- Эксмо, 2010.
- ISBN 978-5-699-40344-8.
- PDF: 416 pages, 83,321,532 bytes.
- The PDF text layer was extracted as a whole and the low-text pages were rendered from the original PDF for visual inspection.

## OCR / blank-page audit

The following PDF pages have no usable text layer. Visual inspection separates genuinely blank/near-blank pages from pages containing meaningful image content:

| PDF page | Visual result | Editorial action |
|---:|---|---|
| 6, 8, 24, 46 | White/blank page | No exercise content to recover |
| 81 | Anatomical drawing plus three abdominal exercise panels (a–c) | Caption transcribed below; retain image reference and do not infer beyond caption |
| 168 | White/blank page | No text to recover |
| 187 | Eight static-training photo examples with readable captions | Captions manually transcribed below; page is image-checked |
| 246 | White/blank page | No text to recover |
| 264 | White/blank page | No text to recover |
| 282 | White/blank page | No text to recover |
| 302 | White/blank page | No text to recover |
| 312 | Almost entirely blank scan with a tiny isolated mark; no recoverable exercise text visible at rendered resolution | Treat as no usable source content; revisit only if higher-quality scan is found |
| 326 | White/blank page | No text to recover |
| 358 | White/blank page | No text to recover |
| 366 | White/blank page | No text to recover |
| 402, 404 | White/blank pages | No text to recover |
| 410 | White/blank page | No text to recover |

Pages 187 and 81 are not missing pages: they are image-led pages.

### Page 81 — figure 5.11 caption
The printed caption identifies:
- (a) задние прямые мышцы живота тренируются при помощи сгибания туловища;
- (b) наружные и внутренние косые мышцы живота тренируются при помощи поворота туловища;
- (c) поперечные мышцы живота, расположенные под прямыми и косыми мышцами живота, тренируются при помощи подъёма ног в положении лёжа.

The figure labels are visible, but this transcription is limited to the printed caption. It is not a complete anatomical review and does not authorize additional muscle-role claims.

### Page 187 — «Примеры позиций статического тренинга»
Eight captions are readable:
1. Статический жим штанги на горизонтальной скамье.
2. Статическое приседание.
3. Статическая становая тяга.
4. Статический жим штанги над головой.
5. Статическая тяга на тросовом тренажёре в положении сидя.
6. Статический трицепсовый жим вниз.
7. Статическое сгибание рук со штангой.
8. Статический подъём на носки в положении стоя.

Treat these as static/isometric execution examples associated with their respective movement families, not as eight wholly unrelated base movements. Preserve each exact source caption as an alias/source label. The image alone does not specify hold duration, joint angle, loading prescription, or progression.

The 2010 PDF itself contains multiple blank/near-blank leaves; a missing OCR text block is not automatically missing book content.

## Confirmed table issue — page 403

The original rendered table explicitly prints **1.25 kg = 7 lb** in the barbell-plate conversion table. This is retained as a source transcription but is flagged as a likely source/printing error; it must not be used as a valid conversion in product calculations. The printed conversion key elsewhere on the page is 1 kg = 2.2 lb. Do not silently replace the author's printed value: store both the raw source value and a separate verified conversion if the product later needs one.

Other table values on page 403 visually match the extracted text.

## Catalogue coverage and duplicate policy

- Exercise names are not globally unique by string alone. Variants that differ by implement, grip, unilateral/bilateral execution, bench angle, cable direction, body position, or machine are distinct variants and must not be collapsed.
- Candidate synonym families for canonicalization include: “подъём на носки” / “подъём на носки стоя”; “сгибание туловища” / “скручивание”; “тяга к подбородку” across barbell, dumbbell, Smith, and cable; “жим над головой” across implements and positions.
- The source catalog often groups movements by target body part. MUSCLE MAP must instead store movement pattern and equipment separately from muscle involvement. A chapter heading alone is not enough evidence to assign primary movers, synergists, or stabilizers.
- Some existing quarter modules contain exercise title lists and general technique notes rather than full exercise records. Do not promote those entries to fully reviewed exercise cards without checking the relevant source page.

## Canonical MUSCLE MAP exercise contract

Use the shared `ExerciseContent` interface in `packages/shared-types/src/index.ts`. Required editorial rules for Stoppani imports:

1. Stable `id`: `stoppani-<normalized-slug>-<variant>`; never use the display name as the identifier.
2. `name`: one canonical Russian display name; `aliases` stores the exact source variants and common synonyms.
3. `category`: normally `strength`; movement pattern is a separate field/extension, not a replacement for category.
4. `equipment`: normalized controlled vocabulary (barbell, dumbbell, cable, machine, bodyweight, bench, fitball, medicine_ball, rack, pull_up_bar).
5. `summary`: simple / practical / scientific layers. Do not invent scientific explanations from the exercise title.
6. `setupSteps` and `executionSteps`: only what the cited source supports; do not add generic coaching cues under the source's name.
7. `muscleInvolvement`: leave empty until an anatomical source verifies the roles. Do not infer all roles from the chapter heading.
8. `commonErrors`, `regressions`, `progressions`, `alternatives`: empty arrays when the source does not support them; do not fabricate.
9. `limitations`: note OCR gaps, missing illustrations, high-skill demands, and source-era caveats.
10. `sourceIds`: link every record to a precise page reference; verification status is text_checked, image_checked, partially_checked, or unresolved.
11. New source-derived records remain `draft` until editorial review. A source-checked status means fidelity to the book, not medical or scientific endorsement.

## Known limitations still open

- Page 187 captions are now transcribed; the photographs do not provide enough evidence to infer hold duration, joint angles, or loading.
- The table value 1.25 kg = 7 lb is a likely printed error and remains quarantined.
- The whole catalog has not yet been mechanically converted into individual `ExerciseContent` records. A first image-verified batch of eight static-training variants from page 187 is now represented in `stoppani-static-training-exercises.ts` and exported from the content index; all remain `draft`.
- Duplicate detection must compare normalized names plus variant attributes; exact-string matching alone would create false merges.
- Previously processed ranges 1–10, 91–170, 171–274, and 275–401 still need a systematic page-to-record traceability pass. Earlier ranges 11–90 have not been comprehensively re-audited.

## Release gate

Do not mark the Stoppani content as `expert_reviewed`, do not merge the branch into main, and do not expose source-era high-intensity protocols as recommended plans until:
- source page checks are complete,
- exercise variants are normalized,
- content is converted to the shared model,
- a qualified reviewer has checked anatomy, biomechanics, and safety,
- typecheck and app tests have been run.


## Normalized catalogue registry update — 2026-11-28

A unified typed registry is now available as `stoppaniNormalizedExerciseCatalogue` from `apps/mobile/src/content/stoppani-normalized-catalogue.ts`, exported through the content index.

Current registry count: **216** catalogue records:
- 143 entries, pages 275–378;
- 73 entries, pages 248–274 and 379–401.

The eight static examples from page 187 are maintained separately because they describe isometric modes. The dedicated calf cards also remain in their original module and are linked through the conservative deduplication map, not duplicated into this 216-entry registry.

The normalized registry standardizes the shared content shape, stable IDs, source-page IDs, and explicitly named equipment. It deliberately leaves technique, movement pattern, and muscle involvement empty when the catalogue listing alone does not support those fields. All records remain draft. This is a structured first conversion, not a claim that every exercise has been fully researched or expert-reviewed.


## Chapter 5 table verification — pages 60–82

The PDF text layer was re-extracted directly for pp. 60–82. The following checks were made against the existing programming modules:

- **Table 5.10, p. 61 (chest):** confirms 1 exercise / 3–6 total sets for whole-body; 2 / 6–8 for upper/lower or two-day; 3 / 6–12 for three-day; 4 / 8–16 for four-day; 4–5 / 10–20 for five-day; 4 / 8–16 for twice-daily. The source footnote says barbell exercises may be replaced with Smith-machine exercises. Existing guide has the same broad exercise families and set bands; it should preserve the footnote when rendered.
- **Table 5.11, pp. 62–63 (shoulders):** confirms 1 / 3–6, 2 / 6–8, 3 / 6–12, and 4 / 8–16 sets according to split. The source recommends including rear-deltoid isolation at least monthly for the whole-body split. The existing guide should not imply a different monthly frequency.
- **Table 5.12, pp. 64–65 (back):** confirms 1 / 3–6, 2 / 6–8, 3 / 6–12, 4 / 8–16, 4–5 / 10–20, and 4 / 8–16 for the respective splits. Lower-back exercise is additionally suggested weekly in most variants; for the five-day table it is the fifth exercise. This lower-back recommendation is additional to the listed total set band and should not be silently counted as a separate set prescription.
- **Trapezius, p. 66:** descriptive text and figure, but no separate split-program table in this page range. The legacy module correctly has no invented table 5.xx for traps.
- **Table 5.13, pp. 67–68 (triceps):** confirms 1 / 2–4, 2 / 4–8, 3 / 6–12, and 3–4 / 6–16. The four-exercise order alternates overhead and lying extensions, then uses an arm-at-side extension with grip variation. This is more specific than a generic “three or four isolation exercises” summary.
- **Table 5.14, pp. 69–70 (biceps):** confirms 1 / 2–4, 2 / 4–8, 3 / 6–12, and 3–4 / 6–16. The author prioritizes reverse-grip curls, then alternates long/short-head emphasis and includes brachialis work. The text says exercise order is less important than movement variety.
- **Table 5.15, p. 72 (forearms):** confirms 1 / 2–4 for whole-body and upper/lower/two-day; 2 / 4–8 for three-, four-, five-day and twice-daily splits. Grip work, when needed because grip limits back/biceps training, is placed before wrist flexion/extension work.
- **Table 5.16, p. 75 (quadriceps):** confirms 1 / 3–6, 2 / 6–8, 3 / 9–12, 4 / 12–16, 4–5 / 12–20, and 4 / 12–16. The five-exercise variant has a conditional order depending on whether the second movement is a leg press or machine squat. The current module summarizes this conditional order rather than fully encoding every branch; this remains a fidelity improvement item.
- **Table 5.17, p. 77 (hamstrings/glutes):** confirms 1 / 2–4, 2 / 4–8, 2 / 4–8, 2–3 / 4–12, 2–3 / 4–12, and 2–3 / 4–12. The table distinguishes hip-extension work from leg-curl work. For three exercises, the source places hip extension first and then two leg-curl variations.
- **Table 5.18, p. 79 (calves):** confirms 1 / 3–6, 2 / 6–10, 2 / 6–10, and 2–3 / 6–12 for four-, five-day and twice-daily splits. When three exercises are used, the order includes two gastrocnemius-focused slots with a soleus-focused slot between them; the source also suggests occasionally placing the soleus exercise first.
- **Table 5.19, p. 82 (abdominals):** this table was missing from the earlier 71–80 extraction and has now been transcribed into `stoppani-lower-body-core.ts`. It confirms 1 / 3–4, 2 / 6–8, 3 / 6–10, 3–4 / 6–16, and 4 / 8–16 for the split variants. It distinguishes transverse, lower, upper and oblique abdominal exercise categories. The lower-body/core source locator now extends through p. 82.

### Corrections made during this pass

- Added the complete split-specific order and set ranges for table 5.19.
- Corrected the lower-body/core source locator from pp. 71–80 to pp. 71–82.
- Corrected the chest/muscle-programming source locator to start at p. 60 because table 5.10 and its introductory text begin there.
- Changed source verification labels for pp. 61–70 and pp. 71–82 from `image_checked` to `text_checked`: the verification performed here is primarily a page-by-page text-layer check, not a full image/illustration verification. Figure 5.11 on p. 81 remains separately image-checked in the earlier audit.

All these are source-fidelity checks only. Anatomical, biomechanical and training-effect claims remain author-attributed and require independent contemporary evidence review. The set ranges are not endorsed as current recommendations.


### Chapter 5 follow-up fidelity corrections — 2026-11-28

A second pass compared the exact table text on PDF pages 65 and 75 with the structured records:

- **Table 5.12, p. 65:** weekly lower-back work is now represented as a separate additional recommendation for the whole-body, upper/lower or two-day, three-day, four-day and twice-daily variants. It is not silently folded into the table's total-set range. In the five-day variant, the lower-back movement is explicitly the fifth exercise.
- **Table 5.12, p. 65:** the four-day and twice-daily exercise order now preserves the source's third movement as an alternating choice between the two principal pulling categories, followed by straight-arm pulldown or pullover.
- **Table 5.16, p. 75:** corrected the whole-body total from 3–4 to **3–6** sets. The five-exercise option now records the conditional third- and fourth-exercise branches from the table instead of collapsing them into a generic multi-joint sequence. The four-exercise and twice-daily sequences are also spelled out.
- **Table 5.10, p. 61:** the Smith-machine substitution footnote is preserved in the chest guide's source notes.

These changes improve transcription fidelity only. They do not validate the author's programming as current evidence-based guidance or an individualized prescription.


### Chapter 5 follow-up verification — tables 5.13–5.18 and split tables 5.8–5.9 — 2026-11-28

The original PDF text layer was re-extracted for pp. 47–60 and 67–79. Structured records were checked and corrected as follows:

- **Table 5.13, pp. 67–68 (triceps):** the three-exercise sequence is one compound movement, one overhead or lying extension, then an arm-at-side extension. For four exercises, the third is the alternate overhead/lying extension and the fourth is the arm-at-side extension. The four-exercise conditional branch is now explicit.
- **Table 5.14, pp. 69–70 (biceps):** for three exercises, the sequence is reverse-grip curl, one long- or short-head emphasis, and brachialis exercise. For four exercises, the third movement emphasizes the other biceps head and the fourth trains brachialis. The previous generic ordering has been made explicit.
- **Table 5.15, pp. 71–72 (forearms):** the 3-, 4-, 5-day and twice-daily variants use two exercises / 4–8 total sets, one wrist-flexion and one wrist-extension movement, alternating their order between sessions and varying movement types. The table permits omitting separate forearm work for whole-body and upper/lower or two-day splits as described in the surrounding text.
- **Table 5.17, pp. 76–77 (hamstrings/glutes):** confirmed 1 / 2–4, 2 / 4–8, 2 / 4–8, then 2–3 / 4–12 for four-day, five-day and twice-daily splits. The second exercise remains a knee-flexion movement whether the session uses two or three exercises; the third is another knee-flexion movement when present.
- **Table 5.18, pp. 78–79 (calves):** confirmed 1 / 3–6, 2 / 6–10, 2 / 6–10, then 2–3 / 6–12 for four-day, five-day and twice-daily splits. When three exercises are used, the second is another gastrocnemius-focused exercise and the third is soleus-focused; the source also suggests occasionally starting with the soleus exercise.
- **Tables 5.8 and 5.9, pp. 56–58:** the split framework now records the exact day-by-day muscle-group distribution for the five-day split and the morning/evening schedule for the twice-daily split. The full exercise, set and repetition lists have not yet been transcribed into structured records.

These are source-fidelity checks against the Russian 2010 edition's text layer. They do not validate the author's anatomical explanations or programming recommendations as current evidence-based guidance.


### Full structured transcription of split tables 5.8–5.9 — 2026-11-28

Pages 57 and 58 were rendered at high resolution and visually checked against the PDF, not only extracted from the text layer. A new module, `apps/mobile/src/content/stoppani-split-table-exercises.ts`, stores the exercise rows for both tables with session, muscle group, exercise title, printed set count, repetition range and page locator. The module is exported from the content index.

- **Table 5.8 (p. 57):** the five-day split is transcribed across Monday–Friday: chest and abdominal press; quadriceps, hamstrings and calves; back; shoulders, trapezius and abdominal press; triceps, biceps and forearms.
- **Table 5.9 (p. 58):** the two-session-per-day split is transcribed for Monday, Tuesday, Thursday and Friday, with morning and evening sessions and all visible exercise rows.
- Repeated exercise names in the source are retained as separate rows rather than deduplicated.
- Where table 5.8 leaves a set-count cell blank for a consecutive exercise, the structured value is `null` and a transcription note explains that the printed cell was blank. No set count is inferred from a neighboring row.
- All rows remain `draft`. The source table transcription is image-checked; this does not mean the exercise selection or high-volume schedules are endorsed as current recommendations.


### Full structured transcription of table 5.2 — 2026-11-28

Page 49 was rendered at high resolution and visually checked. The experienced full-body split (table 5.2) is now represented in `stoppani-split-table-exercises.ts` with all 25 visible exercise rows across Monday, Wednesday and Friday, including the printed set and repetition values. The source lists the exercises without a separate muscle-group column for each row; the structured rows therefore use the neutral group label “Все основные группы” rather than assigning an inferred muscle group to every exercise. All rows remain draft.


### Full structured transcription of split tables 5.4–5.7 — 2026-11-28

Pages 51 and 53–55 were rendered at high resolution and visually checked against the PDF. The module `apps/mobile/src/content/stoppani-split-table-exercises.ts` now contains the exercise rows, training session, muscle-group label, printed set count, repetition range and source page for:

- **Table 5.4, p. 51:** two-day split, Monday/Tuesday/Thursday/Friday — 36 exercise rows.
- **Table 5.5, p. 53:** three-day split, Monday/Wednesday/Friday — 25 exercise rows.
- **Table 5.6, p. 54:** four-day split pairing large and assisting muscle groups — 32 exercise rows.
- **Table 5.7, p. 55:** four-day split pairing antagonist groups — 32 exercise rows.

The source's grouping and exercise names are retained as printed, including its terminology for movements. Two repetition cells are not reliably legible in the scan (standing calf raise in table 5.6; first wrist-curl row in table 5.7). These are marked `неразборчиво` with transcription notes instead of guessed values. All entries remain `draft`. This is a source transcription check, not expert review or endorsement of the programs as current individualized training recommendations.


### Full structured transcription of split tables 5.1 and 5.3 — 2026-11-28

Pages 48 and 50 were rendered at high resolution and visually checked against the printed Russian edition.

- **Table 5.1, p. 48:** beginner full-body session; all 8 exercise rows, set counts and repetition ranges are now represented.
- **Table 5.3, p. 50:** experienced upper/lower full-body split; all 36 exercise rows are represented across Monday (upper body), Tuesday (lower body), Thursday (upper body) and Friday (lower body). Muscle-group labels, exercise names, set counts and repetition ranges follow the printed table.

The records were added to `stoppani-split-table-exercises.ts` and exported from the content index. They remain draft and source-attributed. This verifies transcription only; it does not constitute contemporary evidence review or an individualized training recommendation.
