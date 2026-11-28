# MUSCLE MAP — Content model (v0.1)

## Purpose

This document defines the smallest shared structure for adding reviewed training knowledge without coupling content to screen components. It is a working product specification, not medical guidance.

## Core principles

- Athlete-first: the user should understand what to do before being invited to read the science.
- Progressive disclosure: simple explanation first; practical detail and deeper science are optional.
- Traceability: every substantive knowledge claim should retain its source and review status.
- Safety: no diagnosis, treatment prescription, or promise that an exercise is universally safe.
- Small increments: add and review one content group at a time.

## 1. Exercise record

Each exercise should eventually support these fields:

| Field | Meaning |
|---|---|
| id | Stable unique identifier |
| name | Display name |
| aliases | Alternative names and translations |
| summary | One-sentence beginner explanation |
| goals | Strength, hypertrophy, endurance, mobility, coordination, etc. |
| movement_pattern | Squat, hinge, push, pull, carry, locomotion, rotation, etc. |
| equipment | Required and optional equipment |
| level | Beginner, intermediate, advanced, or context-dependent |
| primary_muscles | Muscles principally producing the movement |
| secondary_muscles | Muscles assisting or stabilizing |
| joints_and_actions | Relevant joints and movement actions |
| setup_steps | Starting position |
| execution_steps | Short ordered technique instructions |
| breathing | General breathing cue, where appropriate |
| common_errors | Observable errors and concise corrections |
| regressions | Easier variations |
| progressions | More demanding variations |
| alternatives | Exercises with a similar training purpose |
| dosage_notes | Evidence-reviewed programming considerations |
| cautions | Contexts requiring modification or professional assessment |
| media | Original or appropriately licensed media references |
| sources | Page-level provenance records |
| review_status | Draft, source_checked, evidence_reviewed, approved, needs_revision |

Muscle involvement must be described with appropriate nuance. A muscle can be a prime mover, synergist, stabilizer, or have a role that changes with technique and variation. Avoid binary claims such as “this exercise works only this muscle.”

## 2. Source and evidence record

Every source-derived statement should be traceable.

Suggested source fields:
- source_id
- title
- author_or_organization
- edition
- publication_year
- file_id_or_reference
- printed_page
- pdf_page
- section_or_figure
- claim_or_observation
- extraction_quality (text, image_checked, uncertain)
- review_notes

Keep author statements distinct from our interpretation and from later external evidence. If a page is unreadable, mark it as unresolved rather than filling the gap from memory.

## 3. Training knowledge

Training content should distinguish:
- goal and intended adaptation;
- training mode (strength, aerobic endurance, intervals, mobility, skill);
- intensity and how it is described;
- duration, sets, repetitions, rest and frequency where relevant;
- progression and recovery considerations;
- level and equipment assumptions;
- cautions and individual factors.

Do not turn a sample plan into an individualized prescription without collecting the necessary context and applying appropriate safety rules.

## 4. Nutrition content

Nutrition guidance should be organized by:
- training context (short/easy cardio, prolonged endurance, strength, intervals, mobility);
- timing (pre, during, post, and general daily pattern);
- purpose (comfort, hydration, energy availability, recovery);
- food examples and practical substitutions;
- relevant individual considerations and uncertainty;
- source and review status.

Avoid rigid “anabolic window” claims, mandatory supplements, or one-size-fits-all meal prescriptions. Distinguish general education from advice requiring a qualified dietitian or clinician.

## 5. Beginner and deep-learning layers

Each topic should have three presentation layers:

1. **Quick answer** — plain language, one clear action or idea.
2. **How to apply it** — technique, examples, and practical context.
3. **Why it works** — anatomy, biomechanics, physiology, and source references.

The beginner layer must remain understandable without opening the deeper layers.

## 6. Review workflow

1. Identify the exact source and page.
2. Inspect text, tables, captions, and illustrations.
3. Record what the author actually states.
4. Separate interpretation from source content.
5. Check current evidence where the product intends to make a present-day recommendation.
6. Review safety wording and scope.
7. Approve a small content batch.
8. Add it to the app only after the content model and UI are ready.

## 7. First implementation boundary

For the next app increment, do not add a large exercise catalogue. First create a typed content model and a tiny, explicitly labelled sample set. Keep the existing workout logger intact until the replacement module is independently tested.

## Status

Version 0.1 — initial content architecture. No exercise or nutrition recommendation in this document is marked as clinically reviewed or approved for production.
