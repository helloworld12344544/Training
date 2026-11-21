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
- Workout Builder with a small exercise catalogue
- Editable set weight and repetitions
- Set completion checkmarks and a 60-second rest timer
- Local workout history using AsyncStorage

## Prototype limitations

Workout plans and exercise entries are starter examples, not individualized prescriptions. The app does not diagnose injuries or provide medical treatment. Session history is stored locally on the device; there is no account sync or cloud backup yet.

## Next engineering milestones

1. Validate the app on a real device and fix platform-specific UI issues.
2. Expand the exercise model with equipment, movement pattern, instructions and reviewed muscle involvement.
3. Add a proper workout-session lifecycle and editing/deletion of saved history.
4. Add tests and backend synchronization.
5. Design the anatomy data model before integrating licensed 3D assets.
