# Stoppani 2010 — conservative deduplication pass

Branch: `content/stoppani-calf-exercises-v0.1`

## Scope actually compared
- `stoppani-calf-exercises.ts`: eight typed calf exercise records.
- `stoppani-exercise-catalog-quarter3.ts`: 143 named exercise entries extracted from the catalogue object.
- `stoppani-abs-fullbody-glossary-final.ts`: abdominal catalogue, full-body catalogue, and technique examples.
- `stoppani-strength-methods-and-cycles.ts`: chest and shoulder exercise catalogue names, plus strength-method examples.
- `stoppani-static-training-exercises.ts`: eight image-checked static examples from p. 187.

This is a conservative pass over the currently available content modules, not a claim that every page in the book has been re-audited or that every catalogue record has already been converted to `ExerciseContent`.

## Confirmed canonical reuse: calf catalogue

The dedicated typed calf records are the canonical exercise cards for these matches. The later catalogue list must point to these IDs rather than create second cards:

| Canonical card ID | Catalogue label / page | Decision |
|---|---|---|
| `standing-calf-raise-smith` | «Подъём на носки в тренажёре Смита», p. 367–372 section | Same equipment-specific standing calf raise; reuse card |
| `standing-calf-raise-power-rack` | «Подъём на носки в силовой раме стоя», p. 367–372 section | Same equipment-specific standing calf raise; reuse card |
| `donkey-calf-raise` | «Подъём на носки „осликом“», p. 367–372 section | Same named variation; reuse card |
| `seated-calf-raise-machine` | «Подъём на носки в тренажёре сидя», p. 367–372 section | Same seated machine variation; reuse card |
| `seated-calf-raise-dumbbells` | «Подъём на носки сидя с гантелями», p. 367–372 section | Same seated dumbbell variation; reuse card |
| `seated-calf-raise-power-rack` | «Подъём на носки в силовой раме сидя», p. 367–372 section | Same seated rack variation; reuse card |

The source list also contains «Подъём на носки в положении стоя», «Жим стопами на тренажёре» and «Подъём на носки в тренажёре Смита сидя». These are **not** auto-merged: the first does not identify the equipment, the second needs image/technique comparison to determine whether it is the same leg-press calf movement as the existing card, and the third is a distinct seated Smith-machine variant not represented in the typed calf file.

The calf module's other two records, «Подъём на носки в жиме ногами» and «Подъём на носки сидя в тренажёре», do not have a safely identical catalogue label beyond the seated machine match above. Preserve equipment distinctions.

## Static examples on p. 187

All eight records in `stoppani-static-training-exercises.ts` are static/isometric execution modes. Do not merge them into dynamic catalogue records. They can later reference a dynamic base exercise via a separate `baseExerciseId` relationship if the content schema adds one. Until then they remain separate draft records with the page-187 source reference. The source image does not state hold duration or exact joint angle.

## Repeated full-body labels in the same module

In `stoppani-abs-fullbody-glossary-final.ts`, these names occur in the full-body catalogue and again in `techniqueExamples`:
- «Становая тяга гантелей»
- «Отжимание в упоре и тяга с гантелями»
- «Пулловер и жим гантелей»

This is a repeated presentation of a catalogue item as a technique example, not evidence of two different exercises. The future normalized registry should create one exercise card per movement and attach the technique example as additional source-backed detail, not create another card.

## Similar names deliberately kept separate

- «Становая тяга», «Становая тяга на прямых ногах», «Римская становая тяга» and «Римская становая тяга с гантелями»: do not merge from names alone. The source uses different labels and the equipment/technique variants require page-level comparison.
- «Тяга штанги к животу» vs. «Тяга штанги к животу хватом снизу» vs. chest-supported / Smith / rack rows: distinct grip, support, or apparatus attributes.
- «Тяга верхнего блока к груди», reverse-grip version, behind-the-neck version and one-arm version: distinct execution variants.
- Barbell, dumbbell, Smith, cable, machine and unilateral variants of shoulder raises, shrugs, curls, presses and squats remain separate when equipment, body position, grip or laterality differs.
- Abdominal flexion, flexion with rotation, reverse flexion, fitball, cable and medicine-ball variants remain separate when the source caption or setup differs.
- Static and dynamic versions remain separate.

## Naming and ID rules for next conversion pass

1. Preserve the printed source label in `aliases`; choose one canonical Russian display name only after source-page comparison.
2. A display-name match is insufficient for merging. Compare equipment, grip, support, body orientation, unilateral/bilateral execution, range/mode and source page.
3. Use stable source-prefixed IDs for new cards; do not rename existing IDs without a migration map.
4. Keep source references and draft status. A deduplication decision is not an anatomy/safety review.
5. Unresolved pairs remain separate and are marked for image/page verification; false merges are more damaging than temporary duplicates.

## Status
- Confirmed cross-module reuse mappings: 6 calf entries.
- Repeated catalogue/technique-example labels identified: 3.
- Ambiguous candidates deliberately left separate pending page comparison.
- No destructive merges or deletions performed.
- No typecheck, unit test, or app build has been run in this pass.


## Normalization batch status — 2026-11-28

Two typed normalized catalogue batches have now been added:
- `stoppani-quarter3-normalized.ts`: 143 records for pp. 275–378.
- `stoppani-additional-normalized.ts`: 73 records for chest/shoulder pp. 248–274 and abdominal/full-body pp. 379–401. Repeated technique-example entries were excluded from the 73-card count.

Total newly normalized catalogue entries in these two batches: **216**. All remain `draft`. Names and page locators are source-derived. Equipment is filled only where explicitly identifiable in the title; no muscle roles, movement patterns, setup, or execution steps are invented. The normalized files are exported from `apps/mobile/src/content/index.ts`.

This does not yet mean the entire book catalogue is normalized: earlier sections and the dedicated calf cards still need a unified registry/migration map. Existing calf-card IDs are preserved. Six source labels in the later calf catalogue map to those existing cards as documented above; they are not counted as new normalized cards.

The static-training page-187 set remains its own eight-record batch because those are isometric execution examples, not duplicates of dynamic variants.

No destructive deletion or ID migration was performed. Typecheck/build/tests remain unrun.


### Седьмой этап ручной проверки связей

Повторно проверены варианты жима на горизонтальной, наклонной и обратнонаклонной скамье, жим в Смите и скрещивание рук на блоках. Для ряда названий таблиц не указан снаряд; в каталоге соответствующие движения разделены по штанге, гантелям, тренажёру, положению скамьи или положению тела. Новых связей не добавлено, неоднозначные строки оставлены без canonical ID. Полный разбор — в `stoppani-2010-split-exercise-link-review-queue.md`.


### Восьмой этап ручной проверки связей

Сверены уточнённые варианты трицепса со страницами 315–327. Исходный модуль содержит категории и несколько текстовых примеров, но не имеет стабильных ID отдельных карточек для проверенных вариантов. Новых связей не добавлено; строки оставлены с `canonicalExerciseId: null`. Следующая необходимая работа — отдельная нормализация карточек трицепса, а не дальнейшее угадывание связей.
