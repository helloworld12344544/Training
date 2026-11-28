# Initial architecture

## Repository layout

- `apps/mobile`: React Native application built with Expo and TypeScript.
- `apps/backend`: NestJS API application.
- `packages/shared-types`: shared API contracts and domain types.
- `docs`: product and engineering documentation.

## Initial boundaries

The mobile app owns presentation and user interaction. The backend owns server-side operations and, later, persistence and business rules. Shared types define stable request and response contracts.

## Planned evolution

1. Make the mobile and backend Hello World applications run.
2. Define the Builder domain model (program, workout, exercise, set).
3. Add persistence after the model is validated.
4. Prototype anatomy and movement visualizations.
5. Integrate licensed 3D assets after technical and legal review.

The 3D engine is intentionally not fixed in this initial milestone.

## Content architecture (v0.1)

- `packages/shared-types` owns framework-independent content contracts.
- `ExerciseContent` and `MuscleContent` describe reusable educational catalogue data.
- `WorkoutExerciseEntry` and `WorkoutSetEntry` describe session-specific planned/performed data.
- `ContentSourceReference` records source identity, precise locator, verification state, and rights notes.
- `ContentReviewStatus` prevents draft or outdated material from being mistaken for reviewed guidance.

The content contract is deliberately separate from React Native components and persistence. The mobile app should consume these contracts through a small content/repository boundary rather than embedding catalogue records inside screen components.

### Safe migration rule

The existing workout logger remains the working implementation while the content model is introduced. Migrate one bounded feature at a time, keep storage compatibility in mind, and verify typecheck/build plus a manual device smoke test before replacing any existing flow.
