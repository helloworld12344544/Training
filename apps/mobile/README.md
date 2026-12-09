# MUSCLE MAP — Mobile

Athlete-first mobile app built with Expo, React Native and TypeScript.

## Run locally

Requirements:
- Node.js LTS
- npm
- Expo Go on a compatible iOS or Android device, or an installed simulator

From the repository root:

```bash
npm install
npm run mobile
```

Scan the QR code with Expo Go, or press `i` / `a` in the Expo terminal to open an available simulator.

## Current prototype

- Premium dark visual system
- Today, Train and Progress tabs
- Sample workout plans
- Stoppani exercise library imported from a draft source index (canonical entries only; legacy duplicate aliases excluded from browsing)
- Search and filtering across exercise name, muscle-group chapter, category and equipment
- Exercise detail pages with source page, source locator, draft classification and explicit review status
- Source-derived setup and execution notes for 202 canonical exercises (text checked; visual review pending)
- Workout Builder with a small exercise catalogue
- Editable set weight and repetitions
- Set completion checkmarks and a 60-second rest timer
- Local workout history using AsyncStorage

## Prototype limitations

Workout plans and exercise entries are starter examples, not individualized prescriptions. The app does not diagnose injuries or provide medical treatment. Session history is stored locally on the device; there is no account sync or cloud backup yet.

## Stoppani source integration status

The app currently bundles the 256-row source index from `docs/book-analysis/exercise-index-draft-v1.md`. Twenty-two legacy full-body aliases are retained in the source data for migration traceability and hidden from the catalogue; 234 canonical entries are browsable across 12 muscle-group sections. This is a source index, not a count of unique approved movements.

Technique notes are maintained separately in `src/data/stoppani-exercise-notes.ts`. There are 234 source-derived technique-note entries covering all 234 canonical exercises across chest (29), shoulders (31), back (26), trapezius (14), triceps (17), biceps (20), forearms/grip (9), quadriceps (19), hamstrings/glutes (10), calves (9), core (28) and full-body movements (22). All entries remain pending visual page review and technical/safety validation. Anatomy mappings currently cover 202/234 entries; 32 (18 shoulder + 14 trapezius) still need anatomy review. See `docs/book-analysis/exercise-data-integrity-audit-2026-12-09.md` for exact coverage. Paraphrased setup and execution notes cover the currently transcribed portions of printed pages 248–401; every entry remains pending visual page review and technical/safety validation. See `docs/book-analysis/exercise-data-integrity-audit-2026-12-09.md` for exact coverage. The app must not infer muscle roles, joint actions, safety clearance or dosage from the title alone. The app must not infer muscle roles, joint actions, safety clearance or dosage from the title alone.

## Next engineering milestones

1. Validate the app on a real device and fix platform-specific UI issues.
2. Expand the exercise model with equipment, movement pattern, instructions and reviewed muscle involvement.
3. Add a proper workout-session lifecycle and editing/deletion of saved history.
4. Add tests and backend synchronization.
5. Design the anatomy data model before integrating licensed 3D assets.


### Draft anatomy layer

Exercise details also display a separate editorial anatomy hypothesis layer from `src/data/stoppani-exercise-anatomy.ts`: primary/secondary muscles, stabilizers, joint actions and broad contraction phases. It currently covers 202 source-note exercise IDs. These are explicitly unvalidated drafts, not claims from the book or medical/coaching prescriptions. Do not use them to drive training recommendations or 3D activation until visual, anatomical and expert review is complete.


### Muscle structure ontology — first pass

The prototype now has a stable anatomical structure dictionary in `src/data/anatomy-muscles.ts` (49 structures/groups), with IDs, broad region keys and cautious functional summaries. The 202 exercise-anatomy records now reference these IDs for primary, secondary and stabilizing roles; the existing readable labels remain for traceability. The exercise detail view resolves those IDs into anatomical structure names.

This is a data-model milestone, not a finished anatomical atlas: some entries intentionally remain functional groups (for example, forearm flexors, core stabilizers and hamstrings) rather than pretending the source mapping identifies individual muscles. Region keys are planned 3D targets only; there are no meshes, surface coordinates or activation weights yet. All mappings require authoritative anatomy/biomechanics review before being used for muscle highlighting or training advice.
