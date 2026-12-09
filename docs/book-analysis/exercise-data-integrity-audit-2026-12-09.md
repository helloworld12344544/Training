# Exercise data integrity audit — 2026-12-09

Scope: static cross-file audit of the current `main` branch. This audit checks identifiers and relationships; it does not certify exercise technique, anatomy, safety or source fidelity.

## Results

| Dataset | Rows | Unique IDs | Result |
|---|---:|---:|---|
| Exercise index | 256 | 256 | 234 canonical entries + 22 legacy full-body aliases, based on their explicit migration status |
| Technique notes | 234 | 234 | Every canonical exercise has a technique note; all note IDs resolve |
| Exercise anatomy draft | 202 | 202 | All anatomy IDs resolve to exercise IDs |
| Anatomy dictionary | 49 | 49 | All referenced muscle IDs resolve |

Cross-reference checks:
- Unknown muscle IDs referenced by anatomy entries: 0.
- Notes with no matching exercise: 0.
- Anatomy entries with no matching exercise: 0.
- Canonical exercises without technique notes: 0.
- Canonical exercises without anatomy mappings: 32 (18 shoulder and 14 trapezius entries).
- Legacy aliases without note/anatomy entries: 22 (expected; aliases must not become separately browsable exercises).
- Exercise IDs duplicated in the source index: 0.

## Canonical coverage by group

| Group | Canonical entries | Technique notes | Anatomy mappings | Missing notes/anatomy |
|---|---:|---:|---:|---:|
| Грудь | 29 | 29 | 29 | 0 |
| Плечи | 31 | 31 | 13 | 0 technique notes missing |
| Спина | 26 | 26 | 26 | 0 |
| Трапециевидные мышцы | 14 | 14 | 0 | 0 technique notes missing |
| Трицепсы | 17 | 17 | 17 | 0 |
| Бицепсы | 20 | 20 | 20 | 0 |
| Предплечья | 9 | 9 | 9 | 0 |
| Квадрицепсы | 19 | 19 | 19 | 0 |
| Задняя поверхность бедра и ягодицы | 10 | 10 | 10 | 0 |
| Икры | 9 | 9 | 9 | 0 |
| Пресс и корпус | 28 | 28 | 28 | 0 |
| Всё тело | 22 | 22 | 22 | 0 |
| **Итого** | **234** | **234** | **202** | **0 technique notes missing; 32 anatomy mappings missing** |

The 22 alias rows in the source index are excluded from canonical coverage totals.

## Findings and actions

1. **Coverage gap:** 18 canonical shoulder exercises and all 14 trapezius exercises currently lack both technique notes and anatomy mappings. Do not silently fill these from exercise names. The next source-work tranche must transcribe and visually check their exact book pages, then create notes. Anatomy should follow only after movement mechanics and execution variants are understood.
2. **README overstatement:** the mobile README described the library as imported from a “reviewed source index” and referred to notes for the “first 15 chest exercises”, which does not accurately describe the current 202-entry notes layer. Update the wording to distinguish text extraction from visual verification and to state the exact coverage.
3. **No production approval:** all 234 canonical index entries remain marked `source_contents_checked_visual_review_pending`. The integrity checks here do not change that status.
4. **No destructive migration:** aliases remain in the index. Do not remove or rewrite them until all code, storage, analytics and persisted user references are searched and a migration is planned.
5. **Build not run:** GitHub file inspection does not execute the TypeScript compiler. A local install and `npm run typecheck --workspace @muscle-map/mobile` are still required.

## Reproducible checks performed

The audit compared all exercise IDs against note and anatomy keys, checked uniqueness, compared every anatomy muscle reference against the 49-entry dictionary, and grouped canonical coverage by the exercise's source group and migration status.


## Follow-up — trapezius technique notes

- Added 14 source-derived technique-note entries for all 14 canonical trapezius exercises, using extracted text from printed pp. 304–311. Each entry is explicitly marked as pending visual page review; the PDF page images were unavailable in the file extraction response, so no visual verification is claimed.
- Remaining technique-note gap: 18 canonical shoulder exercises. Anatomy gap remains 32 entries: 18 shoulder + 14 trapezius. Do not infer these anatomy mappings from exercise names.


## Follow-up — shoulder technique notes

- Added the remaining 18 shoulder exercise technique-note entries from extracted text on printed pp. 273–281. The shoulder section now has notes for all 31 canonical exercises; combined with the previous tranche, all 234 canonical exercises have technique notes.
- Entries remain marked `text_checked_visual_pending`. The file extraction returned text but not page images; no visual verification is claimed. Ambiguous source OCR or exercise naming is explicitly flagged in individual review notes rather than silently normalized.
- Anatomy remains incomplete for 32 canonical exercises: 18 shoulder and 14 trapezius. All 202 existing anatomy records still resolve to the 49-entry muscle dictionary.
