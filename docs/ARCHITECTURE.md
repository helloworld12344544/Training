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
