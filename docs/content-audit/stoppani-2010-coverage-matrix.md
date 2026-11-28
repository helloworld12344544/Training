# Stoppani (2010) — coverage matrix

Branch: `content/stoppani-calf-exercises-v0.1`

## Scope

Jim Stoppani, *Мышцы и сила. Большая энциклопедия*, Эксмо, 2010, ISBN 978-5-699-40344-8. The PDF has 416 pages. This matrix distinguishes source extraction, normalized app records, visual verification, and editorial review; these are separate states.

## Page-range coverage

| Printed/PDF pages | Source section | Current project representation | State / remaining work |
|---|---|---|---|
| 1–8 | Front matter and contents | Bibliographic details in source modules and audit | Bibliographic extraction exists; several blank leaves visually checked |
| 9–14 | Chapter 1 — key concepts | No dedicated chapter module | **Not yet structured**; extract definitions of strength types, muscle actions, and SAID principle from the source |
| 15–24 | Chapter 2 — training variables | No dedicated chapter module | **Not yet structured**; extract program variables, loading, repetition ranges, rest, speed, and recovery exactly as presented |
| 25–30 | Chapter 3 — training cycles | No dedicated chapter module | **Not yet structured**; extract linear, reverse-linear, undulating periodization and cycle examples; tables need page-level checks |
| 31–40 | Chapter 4 — equipment | Partial taxonomy in `stoppani-hypertrophy-programs.ts` (mainly pp. 41–45); some later equipment terms appear in content | **Incomplete**; add equipment families and source-backed descriptions from pp. 31–40, then reconcile with existing taxonomy |
| 41–45 | Chapter 4 — equipment (continuation) | `stoppaniEquipmentTaxonomy` in `stoppani-hypertrophy-programs.ts` | Structured draft exists; verify taxonomy coverage and table/figure details |
| 47–60 | Chapter 5 — hypertrophy programming | `stoppani-hypertrophy-programs.ts` | Structured draft exists; page 46 is blank; verify all table references and terminology |
| 61–70 | Chapter 5 — muscle-group programming | `stoppani-muscle-programming.ts` | Structured draft exists; image/table verification is not equivalent to expert review |
| 71–80 | Chapter 5 — lower body and core | `stoppani-lower-body-core.ts` | Structured draft exists; figure 5.11 on p. 81 is image-checked separately |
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
