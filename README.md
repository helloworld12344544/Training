# MUSCLE MAP

**3D Anatomy & Intelligent Training Platform**

MUSCLE MAP is a coach-first platform connecting human anatomy, biomechanics, exercises, and training goals.

## First milestone

Build a small, working foundation:
- Mobile app: Hello World screen
- Backend: health endpoint
- Shared types: API response contract
- Documentation: product scope and architecture notes

## Project structure

```
apps/
  mobile/          # Expo + React Native application
  backend/         # NestJS API
packages/
  shared-types/    # Shared TypeScript contracts
docs/              # Product and engineering notes
```

## Initial technology direction

- TypeScript
- React Native + Expo (mobile)
- NestJS (API)
- PostgreSQL (planned; not required for the Hello World milestone)

3D rendering technology and anatomy asset pipeline will be selected after validating the first mobile prototype and asset licensing requirements.

## Getting started

See the README inside `apps/mobile` and `apps/backend` for local development instructions.


## Exercise illustration credits

The web exercise catalogue uses reference illustrations from [Open Exercise Illustrations](https://github.com/hitmanrepo/open-exercise-illustrations), licensed under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The source dataset contains AI-generated drawings that have not been validated by a qualified coach or medical professional. Images are matched to the closest available movement by muscle group, equipment and movement pattern; they are visual references, not verified demonstrations of every Stoppani exercise variation. Check the exercise instructions and equipment setup before training.
