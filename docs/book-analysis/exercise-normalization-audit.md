# Exercise taxonomy normalization audit — draft

## Purpose and status

This document proposes a consistent vocabulary for the source index. Current `equipmentDraft` and `movementPatternDraft` values are provisional labels inferred from headings/OCR, not validated biomechanical facts. This pass defines a controlled vocabulary and identifies high-confidence corrections and unresolved classifications. It does not upgrade entries to production status and does not change the shared TypeScript schema.

## Findings from the current inventory

- `bodyweight_or_unspecified` conflates genuine bodyweight movements with missing/uncertain equipment and is not a valid equipment category.
- `undefined` equipment appears on legacy full-body aliases. Retain alias mapping but do not expose these as exercise equipment.
- `extension_or_plantar_flexion` conflates elbow extension, knee extension and plantar flexion.
- `trunk_flexion_or_curl` incorrectly assigns trunk motion to elbow-flexion/curl exercises.
- `compound_or_other` is a catch-all for distinct patterns.
- `pull_or_olympic_lift` conflates ordinary horizontal/vertical pulls, hip-hinge pulls and Olympic-lift derivatives.

## Proposed equipment vocabulary

Use one or more normalized tags; use `unknown` only when the source does not establish equipment. Do not use absence of external load as a synonym for unknown.

| Canonical tag | Meaning / examples |
|---|---|
| `bodyweight` | No external load; floor push-up, unweighted lunge, jump squat |
| `pull_up_bar` | Pull-up/chin-up bar or fixed overhead bar |
| `barbell` | Barbell, including a barbell held in a rack |
| `dumbbell` | One or two dumbbells |
| `kettlebell` | Kettlebell |
| `cable_station` | Cable/pulley station; attachment tracked separately |
| `selectorized_machine` | Fixed-path or selectorized resistance machine |
| `smith_machine` | Smith machine |
| `leg_press_machine` | Leg-press apparatus |
| `t_bar_row_station` | T-bar apparatus; chest support noted separately |
| `bench` | Support surface, not always primary resistance equipment |
| `power_rack` | Rack/stands supporting or starting a barbell movement |
| `stability_ball` | Stability ball |
| `medicine_ball` | Medicine ball |
| `ankle_cuff` | Cable ankle cuff |
| `rope_attachment`, `d_handle`, `straight_bar_attachment` | Cable attachments |
| `partner_assistance` | Partner provides assistance/holds ankles; not resistance equipment |
| `unknown` | Source does not establish equipment or extraction is ambiguous |

Equipment should eventually be modeled by roles (resistance device, support surface, attachment, assistance), not as a flat list. A bench, partner and barbell are not interchangeable equipment types.

## Proposed movement-pattern vocabulary

Use a primary pattern at exercise level. Complexes should carry an ordered sequence of phases rather than being forced into one broad label.

| Canonical tag | Use |
|---|---|
| `horizontal_push` | Bench press, push-up |
| `vertical_push` | Overhead press, push press |
| `horizontal_pull` | Rowing patterns |
| `vertical_pull` | Pull-ups and pulldowns |
| `elbow_flexion` | Biceps curls and hammer curls |
| `elbow_extension` | Triceps extensions and pressdowns |
| `shoulder_abduction` | Lateral raises |
| `shoulder_flexion` | Front raises |
| `shoulder_horizontal_abduction` | Rear-delt fly / reverse fly |
| `shoulder_horizontal_adduction` | Chest fly / cable crossover |
| `scapular_elevation` | Shrugs |
| `scapular_retraction` | Retraction-dominant scapular drills, if explicitly described |
| `scapular_upward_rotation` | Y-raise/upward-rotation emphasis where supported |
| `squat` | Squat family |
| `lunge` | Static, walking and split-lunge family |
| `knee_extension` | Leg extension |
| `knee_flexion` | Leg curl |
| `hip_hinge` | Deadlift and hinge patterns; subtype distinguishes variants |
| `hip_extension` | Hip extension / glute kickback |
| `hip_abduction` | Hip abduction |
| `ankle_plantar_flexion` | Calf raises |
| `trunk_flexion` | Crunch / curl-up |
| `trunk_extension` | Back extension |
| `trunk_rotation` | Rotation / Russian twist, subject to source mechanics |
| `trunk_lateral_flexion` | Side bends |
| `anti_extension`, `anti_rotation`, `anti_lateral_flexion` | Only actual isometric anti-movement tasks |
| `olympic_lift` | Snatch, clean, jerk and derivatives; subtype identifies lift/start position |
| `loaded_carry` | Farmer's walk and loaded carries |
| `grip_hold` | Plate pinch/hold and static grip tasks |
| `jump` | Jumping/plyometric pattern |
| `complex` | Multi-phase complex; later data model must include ordered phases |
| `unknown` | Insufficient source detail |

These are indexing categories, not a substitute for technique review. Do not infer joint actions, muscle roles or safety recommendations from a title alone.

## High-confidence correction candidates

The following are draft-only corrections supported by the exercise names:

- Rows 97–103: replace `extension_or_plantar_flexion` with `elbow_extension`.
- Rows 150–151: replace `extension_or_plantar_flexion` with `knee_extension`.
- Rows 104–123: replace `trunk_flexion_or_curl` with `elbow_flexion`. Rows 124–126 are wrist flexion (`wrist_flexion`); rows 127–129 are reverse wrist curls (`wrist_extension`), not elbow flexion.
- Rows 19–20: review as `shoulder_horizontal_adduction` (cable crossover), not generic compound.
- Rows 95–96: review as `elbow_extension` (triceps kickback), subject to confirming arm path in source.
- Rows 130 and 132: candidate patterns are `grip_hold` and `loaded_carry`. Row 131 is a grip/hanging task; retain a secondary bodyweight-hang descriptor if schema supports it.
- Rows 146–147: use `lunge` rather than `compound_or_other`.

## Equipment requiring source-level review

Do not globally replace `bodyweight_or_unspecified` with `bodyweight`: some rows are loaded or machine movements with missing equipment tags.

- Push-ups are likely bodyweight; pull-ups also require a pull-up bar as support apparatus.
- Leg press and Hackenschmidt/sled patterns require machine equipment, not bodyweight.
- Jefferson and Zercher squats require a barbell even though current equipment is unspecified.
- Good morning / stiff-leg deadlift variants require checking the described setup and equipment.
- Full-body Olympic-lift aliases 153–159 have better equipment tags in canonical counterparts 222–228; use canonical rows as source of truth and retain legacy aliases only for compatibility.

## Legacy values to retire

| Current value | Problem | Replacement approach |
|---|---|---|
| `bodyweight_or_unspecified` | Conflates bodyweight and unknown | Split into `bodyweight`, relevant apparatus, or `unknown` per row |
| `undefined` | Not a category | Legacy aliases only; never canonical |
| `extension_or_plantar_flexion` | Three unrelated joint actions | `elbow_extension`, `knee_extension`, `ankle_plantar_flexion` |
| `trunk_flexion_or_curl` | Incorrectly used for arm curls | `elbow_flexion` for biceps; `trunk_flexion` for trunk exercises |
| `pull_or_olympic_lift` | Mixes rows, pulldowns, hinges and Olympic lifts | Split into horizontal/vertical pull, hip hinge, Olympic lift subtype |
| `push` | Too broad for directional analysis | Split into horizontal/vertical push and relevant joint action |
| `raise_fly_or_rotation` | Mixes distinct shoulder actions | Split by shoulder movement and scapular action |
| `compound_or_other` | Catch-all | Specific primary pattern or `complex` with phases |

## Non-goals and blockers

- No exercise is marked approved or production-ready.
- No anatomy, muscle-role, range-of-motion, injury, contraindication or dosage claims are added.
- No automated replacement of every `bodyweight_or_unspecified` value is safe.
- No schema migration is made in `packages/shared-types` yet. Canonical enums should be introduced only after row-level migration is reviewed.
- Visual checks of source figures and safety review of Olympic/ballistic complexes remain open.
