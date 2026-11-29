# Exercise ID migration map — draft

## Scope

This map resolves the duplicate full-body inventory rows in the draft index. Rows 152–173 and 221–242 refer to the same 22 source entries (pp. 390–401). The canonical draft IDs are the normalized `full_body.*` IDs in rows 221–242. Legacy IDs remain aliases until downstream references and stored data are audited.

**Do not delete legacy IDs yet.** This document is a migration plan, not an executed application/database migration. Before removing aliases, search all persisted records, API payloads, tests, fixtures, analytics events, and client-side references.

| Legacy row | Legacy ID | Canonical row | Canonical ID | Source title | Page |
|---:|---|---:|---|---|---:|
| 152 | `full-body.становая-тяга` | 221 | `full_body.становая-тяга-со-штангой` | Становая тяга | 390 |
| 153 | `full-body.рывок` | 222 | `full_body.рывок-со-штангой` | Рывок | 391 |
| 154 | `full-body.толчок` | 223 | `full_body.толчок-со-штангой` | Толчок | 391 |
| 155 | `full-body.взятие-на-грудь` | 224 | `full_body.взятие-на-грудь-со-штангой` | Взятие на грудь | 392 |
| 156 | `full-body.взятие-на-грудь-с-виса` | 225 | `full_body.взятие-на-грудь-с-виса-со-штангой` | Взятие на грудь с виса | 392 |
| 157 | `full-body.толчковая-тяга-с-подрывом` | 226 | `full_body.толчковая-тяга-с-подрывом` | Толчковая тяга с подрывом | 393 |
| 158 | `full-body.подрыв-с-виса` | 227 | `full_body.подрыв-с-виса` | Подрыв с виса | 393 |
| 159 | `full-body.швунг-жимовоi` | 228 | `full_body.швунг-жимовой-со-штангой` | Швунг жимовой | 394 |
| 160 | `full-body.приседание-со-штангоi-над-головоi` | 229 | `full_body.приседание-со-штангой-над-головой` | Приседание со штангой над головой | 394 |
| 161 | `full-body.становая-тяга-гантелеi` | 230 | `full_body.становая-тяга-с-гантелями` | Становая тяга гантелей | 395 |
| 162 | `full-body.толчок-гантелеi` | 231 | `full_body.толчок-гантелей` | Толчок гантелей | 395 |
| 163 | `full-body.рывок-гантелеi` | 232 | `full_body.рывок-гантелей` | Рывок гантелей | 396 |
| 164 | `full-body.взятие-гантелеi-на-грудь` | 233 | `full_body.взятие-гантелей-на-грудь` | Взятие гантелей на грудь | 396 |
| 165 | `full-body.взятие-гантелеi-на-грудь-с-виса` | 234 | `full_body.взятие-гантелей-на-грудь-с-виса` | Взятие гантелей на грудь с виса | 397 |
| 166 | `full-body.швунг-жимовоi-с-гантелями` | 235 | `full_body.швунг-жимовой-с-гантелями` | Швунг жимовой с гантелями | 397 |
| 167 | `full-body.приседание-с-гантелями-над-головоi` | 236 | `full_body.приседание-с-гантелями-над-головой` | Приседание с гантелями над головой | 398 |
| 168 | `full-body.подъeм-гантелеi` | 237 | `full_body.подъем-гантелей-к-подмышкам` | Подъём гантелей | 398 |
| 169 | `full-body.приседание-прыжок-жим` | 238 | `full_body.приседание-прыжок-жим` | Приседание — прыжок — жим | 399 |
| 170 | `full-body.приседание-с-гантелями-и-жим-над-головоi` | 239 | `full_body.приседание-с-гантелями-и-жим-над-головой` | Приседание с гантелями и жим над головой | 399 |
| 171 | `full-body.отжимание-в-упоре-и-тяга-с-гантелями` | 240 | `full_body.отжимание-в-упоре-и-тяга-с-гантелями` | Отжимание в упоре и тяга с гантелями | 400 |
| 172 | `full-body.становая-тяга-и-тяга-гантелеi-к-подбородку` | 241 | `full_body.становая-тяга-и-тяга-гантелей-к-подбородку` | Становая тяга и тяга гантелей к подбородку | 400 |
| 173 | `full-body.пулловер-и-жим-гантелеi-по-оглавлению-стр-390-описание-находится-за-пределами-текущего-блока` | 242 | `full_body.пулловер-и-жим-гантелей` | Пулловер и жим гантелей (по оглавлению, стр. 390; описание находится за пределами текущего блока) | 401 |

## Rules

1. Treat canonical IDs as the preferred identifiers for new records.
2. Resolve legacy IDs to canonical IDs at a compatibility boundary; do not create duplicate exercise entities.
3. Preserve source title and printed page as provenance, even if the display title is later editorially normalized.
4. Do not merge distinct barbell and dumbbell variants; the mapping pairs are exact source-list duplicates across the two index generations, not claims that different equipment variants are the same movement.
5. Execute a runtime/data migration only after reference search, backup, and explicit compatibility tests.

## Validation status

- Source-page mapping: checked against the exercise list and descriptions on pp. 390–401.
- Repository-wide reference audit: not yet complete.
- Runtime/database migration: not performed.
- Visual, technical, anatomical, and safety review: pending.
