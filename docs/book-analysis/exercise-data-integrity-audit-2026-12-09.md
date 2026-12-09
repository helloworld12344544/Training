# Exercise data integrity audit — 2026-12-09

Scope: static cross-file audit of the current `main` branch. This audit checks identifiers and relationships; it does not certify exercise technique, anatomy, safety or source fidelity.

## Results

| Dataset | Rows | Unique IDs | Result |
|---|---:|---:|---|
| Exercise index | 256 | 256 | 234 canonical entries + 22 legacy full-body aliases, based on their explicit migration status |
| Technique notes | 234 | 234 | Every canonical exercise has a technique note; all note IDs resolve |
| Exercise anatomy draft | 234 | 234 | All anatomy IDs resolve to exercise IDs |
| Anatomy dictionary | 49 | 49 | All referenced muscle IDs resolve |

Cross-reference checks:
- Unknown muscle IDs referenced by anatomy entries: 0.
- Notes with no matching exercise: 0.
- Anatomy entries with no matching exercise: 0.
- Canonical exercises without technique notes: 0.
- Canonical exercises without anatomy mappings: 0.
- Legacy aliases without note/anatomy entries: 22 (expected; aliases must not become separately browsable exercises).
- Exercise IDs duplicated in the source index: 0.

## Canonical coverage by group

| Group | Canonical entries | Technique notes | Anatomy mappings | Missing notes/anatomy |
|---|---:|---:|---:|---:|
| Грудь | 29 | 29 | 29 | 0 |
| Плечи | 31 | 31 | 31 | 0 |
| Спина | 26 | 26 | 26 | 0 |
| Трапециевидные мышцы | 14 | 14 | 14 | 0 |
| Трицепсы | 17 | 17 | 17 | 0 |
| Бицепсы | 20 | 20 | 20 | 0 |
| Предплечья | 9 | 9 | 9 | 0 |
| Квадрицепсы | 19 | 19 | 19 | 0 |
| Задняя поверхность бедра и ягодицы | 10 | 10 | 10 | 0 |
| Икры | 9 | 9 | 9 | 0 |
| Пресс и корпус | 28 | 28 | 28 | 0 |
| Всё тело | 22 | 22 | 22 | 0 |
| **Итого** | **234** | **234** | **234** | **0** |

The 22 alias rows in the source index are excluded from canonical coverage totals.

## Findings and actions

1. **Anatomy first-pass coverage:** all 234 canonical exercise IDs now have a draft anatomy mapping. The 32 newly added shoulder/trapezius mappings are editorial hypotheses based on the transcribed movement descriptions, not claims from the book or expert-approved biomechanics. Several movements still require illustration review to confirm the exact plane of motion and muscle contribution.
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


## Follow-up — first-pass anatomy mapping

- Added 32 draft mappings for the remaining shoulder and trapezius exercise IDs. The anatomy layer now covers all 234 canonical exercise IDs and references only IDs in the 49-entry muscle dictionary.
- These mappings are not expert-reviewed. Joint-action labels and muscle roles are conservative editorial hypotheses based on the text-derived execution notes; unusual positions and movement planes remain flagged for visual verification.
- No anatomy mapping is approved for production, medical advice, coaching prescriptions, or automated 3D muscle activation.