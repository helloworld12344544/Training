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
