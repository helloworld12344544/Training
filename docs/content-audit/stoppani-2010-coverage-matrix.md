# Stoppani (2010) — coverage matrix

Branch: `content/stoppani-calf-exercises-v0.1`

## Scope

Jim Stoppani, *Мышцы и сила. Большая энциклопедия*, Эксмо, 2010, ISBN 978-5-699-40344-8. The PDF has 416 pages. This matrix distinguishes source extraction, normalized app records, visual verification, and editorial review; these are separate states.

## Page-range coverage

| Printed/PDF pages | Source section | Current project representation | State / remaining work |
|---|---|---|---|
| 1–8 | Front matter and contents | Bibliographic details in source modules and audit | Bibliographic extraction exists; several blank leaves visually checked |
| 9–14 | Chapter 1 — key concepts | `stoppani-foundations.ts` | Structured source notes added; text-layer checked. Figure 1.1 visual details are not independently transcribed beyond text captions. |
| 15–24 | Chapter 2 — training variables | `stoppani-foundations.ts` | Seven programming variables and the source tables are structured; PDF page 24 is blank. Some details are summarized rather than fully transcribed. |
| 25–30 | Chapter 3 — training cycles | `stoppani-foundations.ts` | Classic, reverse-linear and undulating models plus key cycle tables structured from text layer; source values remain author examples, not recommendations. |
| 31–40 | Chapter 4 — equipment | `stoppani-equipment-catalogue.ts` | 69-item equipment and accessory registry covers pp. 31–45; legacy taxonomy IDs are mapped. All entries remain draft. |
| 41–45 | Chapter 4 — equipment (continuation) | `stoppani-equipment-catalogue.ts` and legacy `stoppaniEquipmentTaxonomy` | Unified registry now covers variable resistance, isokinetic and nonstandard devices; legacy export retained for compatibility and mapped to canonical IDs. |
| 47–60 | Chapter 5 — hypertrophy programming | `stoppani-hypertrophy-programs.ts`, `stoppani-split-frameworks.ts`, `stoppani-programming-principles.ts` | Nine source table examples (5.1–5.9) are mapped at framework level; three exercise templates exist in legacy module. General principles on reps, rest, exercise order, volume variation and split progression are structured. Tables 5.8 and 5.9 now have complete visually checked exercise-row transcription in `stoppani-split-table-exercises.ts`; table 5.2 now has full visually checked exercise-row transcription; tables 5.4–5.7 still need full exercise-row transcription. Page 46 is blank. |
| 60–70 | Chapter 5 — chest, shoulders, back, trapezius, triceps and biceps | `stoppani-muscle-programming.ts` | Tables 5.10–5.14 checked against PDF text layer; source locator corrected to begin p. 60. Follow-up pass preserves the Smith-machine footnote, separates weekly lower-back guidance from total sets, and encodes the conditional five-exercise quadriceps order; further table/illustration checks remain. |
| 71–82 | Chapter 5 — forearms, legs, calves and abdominals | `stoppani-lower-body-core.ts` | Tables 5.15–5.19 checked against PDF text layer; table 5.19 on p. 82 added. Figure 5.11 on p. 81 is image-checked separately. Tables 5.15, 5.17 and 5.18 are rechecked; conditional calf and hamstring sequences are explicit. Full split-table exercise lists remain outstanding. |
| 81 | Figure 5.11 — abdominal muscles and example movements | Caption and image audit in `stoppani-2010-source-audit.md` | **Image checked**; retain only caption-supported associations, not extra anatomy claims |
| 82–90 | Chapter 5 conclusion / Chapter 6 opening | `stoppani-training-methods.ts` | Structured draft exists; page 82 table and methods need table-level traceability |
| 91–170 | Chapters 6–8 | Existing chapter modules: advanced methods, rest/selection methods, exercise variation, training cycles, fat-loss/strength programs, specialization programs, strength training, main lifts | Source notes exist; **not converted into the unified ExerciseContent model** where exercise records are involved; tables and source-page links need systematic traceability |
| 171–274 | Chapters 9–11 and chest/shoulder catalogue | `stoppani-strength-methods-and-cycles.ts` | Source notes and exercise lists exist; table/illustration gaps are documented; normalized catalogue coverage is partial |
| 275–378 | Chapters 12–20 catalogue | `stoppani-exercise-catalog-quarter3.ts` plus `stoppani-quarter3-normalized.ts` | 143 normalized records for pp. 275–378; not all fields are source-supported or expert-reviewed |
| 379–401 | Chapters 21–22 catalogue | `stoppani-abs-fullbody-glossary-final.ts` plus `stoppani-additional-normalized.ts` | 73 additional normalized records also include pp. 248–274; source records remain drafts |
| 403–416 | Appendix, glossary, bibliography, publication notes | `stoppani-abs-fullbody-glossary-final.ts` and source audit | Table anomaly on p. 403 quarantined; blank/near-blank pages and bibliography notes recorded |

## Current normalized exercise data

The current unified normalized catalogue contains 216 entries:
- 143 entries from pp. 275–378;
- 73 entries from pp. 248–274 and 379–401.

The eight image-caption examples on p. 187 are kept in `stoppani-static-training-exercises.ts` as static/isometric variants, separate from dynamic catalogue movements. The six calf exercise cards remain in their legacy module and are linked by the conservative deduplication map; they have not yet been migrated into the normalized catalogue.

## Priority order

1. Structure Chapters 1–3 (pp. 9–30) as source-derived educational notes, with page-specific citations and no imported outside claims.
2. Complete Chapter 4 equipment coverage (pp. 31–45) and reconcile the existing taxonomy.
3. Convert relevant exercise entries from pp. 91–170 and the calf/static legacy modules to the shared `ExerciseContent` model without duplicate variants.
4. Run a source-page traceability pass over every normalized record, then review tables/illustrations listed in the source audit.
5. Only after source fidelity work, run project typecheck/tests and request qualified anatomy/biomechanics/safety review.

## Editorial state

All newly extracted Stoppani content remains `draft` unless a specific item states otherwise. `image_checked` or `text_checked` means only that the source transcription was checked; it is not an expert endorsement, a medical review, or confirmation that a method is appropriate for every user.


## Update — Chapters 1–3 structured

On 2026-11-28, `apps/mobile/src/content/stoppani-foundations.ts` was added and exported from the content index. It contains:
- definitions distinguishing resistance training, strength training and weight training;
- the seven strength types listed by the author;
- concentric, eccentric and isometric muscle work, plus the author's RM terminology;
- six training principles, including SAID and progressive overload;
- the seven programming variables discussed in Chapter 2;
- the three periodization models and selected source tables from Chapter 3.

Verification is based on the PDF text layer for pages 9–23 and 25–30. Page 24 is blank. The material is source-checked at transcription level only; no independent evidence review or expert review has been performed. The full weekly day-by-day values in table 3.5 are not duplicated into the module; the source remains the authority for that detailed example.


## Update — Chapter 4 equipment catalogue

On 2026-11-28, `apps/mobile/src/content/stoppani-equipment-catalogue.ts` was added and exported. It contains 69 unique records from pp. 31–45, grouped according to the book's four high-level categories:
- constant resistance;
- variable resistance;
- constant velocity;
- nonstandard and new devices.

The registry covers free weights, specialty implements, benches and racks, unstable supports, strongman implements, improvised loads, bodyweight stations, linear machines, cable machines and attachments, variable-resistance machines, elastic resistance, isokinetic devices and the newer device types described by the author.

The older `stoppaniEquipmentTaxonomy` export remains available to avoid breaking existing imports. `stoppaniLegacyEquipmentIdMap` maps its ten existing IDs to canonical entries in the new registry. The legacy export has not been deleted or silently rewritten.

The source text was checked page by page against the PDF text layer for pp. 31–45. The catalogue preserves historical author descriptions and examples; it does not independently validate equipment safety, manufacturer standards, color resistance scales, or performance claims. All records remain draft.


## Update — Chapter 5 split framework audit

On 2026-11-28, the original PDF text layer for pp. 47–60 was re-extracted and compared with the current chapter modules. The following gaps were confirmed:
- Detailed program templates already exist for table 5.1 (beginner full-body), table 5.3 (upper/lower four-day), and table 5.5 (three-day split).
- Tables 5.2, 5.4, 5.6, 5.7, 5.8 and 5.9 were not represented as separate framework records in the legacy program module.
- A new `stoppani-split-frameworks.ts` now records the structure, intended training-experience context, weekly layout, muscle-group distribution and source pages for all nine split types (tables 5.1–5.9), plus the source table for selecting a split by training experience on p. 59.
- The source's explanatory text distinguishes two different four-day structures: combining large and assisting muscle groups (table 5.6) versus pairing antagonist groups (table 5.7). These remain separate.
- The text around the three-day split uses potentially confusing push/pull labels when describing the muscle groups. The source wording is retained as a caution rather than silently corrected.
- The detailed exercise-by-exercise content of tables 5.2 and 5.4–5.9 is still outstanding. The framework records do not claim to replace those full tables.

The existing `stoppani-hypertrophy-programs.ts` source reference was corrected to Chapter 5, pp. 47–60; its legacy equipment taxonomy remains for import compatibility. The canonical equipment registry is now in `stoppani-equipment-catalogue.ts`.

All Chapter 5 records remain draft. The source PDF text layer was inspected for pages 47–60; this is source transcription verification only, not modern evidence review or expert review.


## Update — Chapter 5 general programming principles

On 2026-11-28, pages 58–60 were checked directly against the PDF text layer and structured in `stoppani-programming-principles.ts`:
- author-proposed hypertrophy repetition range: 6–12, with 8–10 described as typical for most exercises;
- short rest intervals described as one to two minutes;
- multi-joint exercises placed before isolation work in the author's general ordering;
- wide differences in training volume among experienced athletes, with the author proposing periods of lower and higher volume;
- periodic changes to the split;
- the exact training-experience progression table: 1–3 months whole body; 4–9 months upper/lower or two-day; 10–18 months three-day; 19+ months four- or five-day.

The experience progression table is on page 60, not page 59; the source locator in the split framework registry was corrected. The chapter's hormone, metabolic and capillarization explanations are explicitly marked as author claims requiring separate contemporary evidence review, not as established MUSCLE MAP guidance.

The text layer for pp. 47–60 has now been re-extracted and checked for these principles. This does not complete full transcription of the exercise tables 5.2 and 5.4–5.9, and it does not constitute expert review.


## Update — Chapter 5 source-table verification, pp. 60–82

On 2026-11-28, tables 5.10–5.19 were rechecked against the original PDF text layer. Table 5.19 (abdominal programming, p. 82) was absent from the earlier lower-body/core extraction and has now been added with split-specific exercise counts, total set ranges and exercise-order logic. The lower-body/core source range now includes pp. 71–82. The chest guide's source range now begins on p. 60 because table 5.10 begins there.

The source audit records the table-by-table values and remaining fidelity gaps. Most notably, the five-exercise quadriceps option in table 5.16 has conditional exercise ordering that is currently summarized rather than fully encoded. Some table guidance also has additional recommendations (for example, weekly lower-back work in table 5.12) that should be represented separately from the table's total-set range.

Verification labels for the two chapter 5 programming modules were corrected to `text_checked`; image checking is separately recorded only where an actual rendered image/figure was inspected. This is not expert review or modern evidence validation.


## Update — Chapter 5 table fidelity follow-up

A direct re-extraction of PDF pp. 64–65 and p. 75 led to corrections in the programming records:
- Table 5.12 lower-back work is stored as an additional weekly recommendation for the relevant splits, separate from the main total-set range; the five-day split retains it as exercise five.
- Table 5.12 four-day and twice-daily order preserves the alternating third movement and the fourth straight-arm pulldown/pullover slot.
- Table 5.16 whole-body quadriceps total is corrected to 3–6 sets. The five-exercise variant now retains the source's conditional order branches.
- Table 5.10's Smith-machine substitution footnote is retained in the chest source notes.

This is source transcription fidelity, not scientific endorsement. All affected records remain draft.


## Update — Chapter 5 tables 5.13–5.18 and split schedules 5.8–5.9

The PDF text layer for pp. 47–60 and 67–79 was re-extracted. The triceps and biceps conditional exercise order in tables 5.13 and 5.14 was made explicit; forearm, hamstring/glute and calf table logic was checked and refined. The five-day and twice-daily split records now include the source's day-by-day muscle-group distribution.

Remaining gap: the full exercise names, sets and repetitions in split tables 5.8 and 5.9 have not yet been represented as structured records. Tables 5.8 and 5.9 now have a separate image-checked structured exercise-row registry, including session, muscle group, exercise, printed sets, repetitions and source page. Blank printed set cells are preserved as null rather than inferred. All content remains draft and source-attributed.


## Update — Full split tables 5.8–5.9 transcribed

On 2026-11-28, pages 57–58 were rendered at high resolution and visually checked. The complete visible exercise rows in table 5.8 (five-day split) and table 5.9 (two sessions per day) were structured in `apps/mobile/src/content/stoppani-split-table-exercises.ts` and exported from the content index. Each row stores the source table, session, muscle group, exercise name, set count as printed, repetition range and source page. Repeated source entries remain separate. Blank set-count cells in table 5.8 remain null with an explanatory note; no neighboring value is assumed. All entries remain draft.

Next source-transcription priority: tables 5.4–5.7.


## Update — Full table 5.2 transcription

Page 49 was rendered at high resolution and visually checked. The 25 exercise rows in table 5.2 (experienced full-body split) are now structured in `stoppani-split-table-exercises.ts` with day, exercise title, printed set count, repetitions and page locator. Because the source table does not assign a muscle-group label to every exercise row, the data uses a neutral “all major groups” label rather than inferring individual muscle groups. All rows remain draft.


## Update — Full split tables 5.4–5.7 transcribed

On 2026-11-28, the printed pages for tables 5.4 (p. 51), 5.5 (p. 53), 5.6 (p. 54) and 5.7 (p. 55) were rendered and visually checked. The exercise-row registry now includes all visible rows, session labels, muscle-group labels, set counts, repetition ranges and page locators. The four tables contain 36, 25, 32 and 32 rows respectively. Two repetition cells remain explicitly unresolved because the scan is not legible; neither was inferred. Named exports were added to the content index. All records remain draft; no build or test result is implied by this content update.


## Update — Full split tables 5.1 and 5.3 transcribed

Pages 48 and 50 were rendered and visually checked. Table 5.1 (beginner full-body session) contributes 8 structured exercise rows; table 5.3 (experienced upper/lower full-body split) contributes 36 rows across four training days. The module and content index now export both tables. Combined with tables 5.2 and 5.4–5.9, the exercise-row registry covers every split exercise table in Chapter 5. All entries remain draft; source transcription is not expert review or validation of training efficacy.


## Update — Split-table repetition audit

The nine exercise tables (5.1–5.9) contain 273 source rows and 123 distinct normalized labels. 59 labels recur across rows; repeated occurrences remain separate program prescriptions. Ten rows retain unresolved source cells: two repetition values are illegible on the page scans, and eight set-count cells are blank in table 5.8. A dedicated report, `docs/content-audit/stoppani-2010-split-table-dedup-audit.md`, records the counts, examples, page verification and conservative deduplication policy. No program rows were deleted or merged.


## Update — Conservative program-row to exercise-card links

Added `stoppani-split-exercise-links.ts` with one stable link record per split-table source row. Of 273 rows, 121 have a unique exact normalized-name match, 3 reuse an explicit pre-existing calf deduplication mapping, and 149 remain unlinked for manual review. Fuzzy matching and automatic merging are deliberately disabled. This is a first-pass reference link, not validation of exercise technique or safety.

### Очередь ручной проверки связей таблиц сплитов

Неразрешённые 149 строк (74 названия) сгруппированы по частоте и исходным страницам в [очереди ручной проверки](./stoppani-2010-split-exercise-link-review-queue.md). Это не утверждённые соответствия: `canonicalExerciseId` остаётся `null`, пока вариант упражнения не подтверждён по каталогу источника.

### Итог ручной проверки связей (2 этапа)

Проверены 48 неразрешённых строк по восьми частым названиям (первый этап — 23 строки, второй — 25). По каталогу книги у каждого общего названия обнаружено несколько вариантов техники/оборудования или положения тела. Новых связей не утверждено; все 149 неразрешённых строк по-прежнему ожидают дополнительного контекста или ручного решения. Подробности — в очереди ручной проверки.

### Третий этап ручной проверки связей

По конкретным уточнённым вариантам бицепса добавлены 3 подтверждённые связи: сгибание рук с гантелями на наклонной скамье (1 строка) и сгибание «молоток» сидя (2 строки). Отдельный вариант лёжа грудью на наклонной скамье оставлен без связи. Общий объём подтверждённых связей теперь 127 из 273 строк; 146 строк остаются неразрешёнными. Подробности — в очереди ручной проверки.

### Четвёртый этап ручной проверки связей

Добавлены 4 подтверждённые связи по вариантам груди, спины и плеч: жим в Смите на горизонтальной скамье (1 строка), тяга гантели одной рукой (2 строки) и подъём руки через сторону на нижнем блоке (1 строка). Всего подтверждённых связей теперь 131 из 273; 142 строки остаются неразрешёнными. Остальные похожие варианты не объединялись без совпадения хвата, оборудования и положения тела.


### Пятый этап ручной проверки связей

Добавлены 4 подтверждённые связи: три строки подъёма гантелей через стороны в наклоне сопоставлены с карточкой разведения гантелей в наклоне (с. 279), одна строка сведения рук в тренажёре «Бабочка» — с карточкой сведения рук в тренажёре (с. 260). Обратные разведения на «Бабочке» не объединялись со сведением для груди. Итого подтверждено 135 из 273 связей; 138 строк остаются без canonical ID. Неоднозначные варианты скамьи, хвата и положения тела по-прежнему не связываются автоматически.


### Шестой этап ручной проверки связей

Добавлены 5 подтверждённых связей по упражнениям спины: одна двуручная тяга штанги в наклоне в Смите (с. 286) и четыре строки тяги верхнего блока к груди широким хватом (с. 294). В каталоге с. 294 широкий хват прямо задан исходным положением — руки шире плеч. Узкий хват и тяга сидя широким хватом оставлены без связи: каталог не выделяет их как однозначные отдельные карточки. Итого подтверждено 140 из 273 связей; 133 строки остаются без canonical ID.


### Обновление — седьмой этап ручной проверки связей

Проверены варианты жима и сведения рук по каталогу на с. 248–260. Новых связей не добавлено: таблицы не всегда указывают снаряд, угол/тип скамьи или положение тела, тогда как каталог разделяет эти варианты. Сохраняются прежние итоги реестра: 140 связанных строк из 273; 133 строки остаются без canonical ID (121 exact-name match и 19 подтверждённых повторно использованных связей; эти категории суммарно дают 140). Проверка не является экспертной оценкой техники или безопасности.


### Обновление — восьмой этап ручной проверки связей

Проведена сверка конкретных вариантов трицепса со страницами 315–327. Выявлено ограничение структуры: каталог содержит группировку и ограниченный набор текстовых примеров, но отдельные нормализованные карточки с каноническими ID для рассмотренных вариантов пока отсутствуют. Связи не создавались. Текущий итог реестра остаётся 140 связанных строк из 273 и 133 строки без canonical ID. Для продолжения нужно нормализовать сам каталог трицепса и затем повторить сопоставление.
