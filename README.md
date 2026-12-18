# PocketTrip

PocketTrip is a mobile-first trip planner for keeping travel plans and day-by-day activities together. Create trips, organize activities by date and time, and track what is complete from one simple interface.

The current version is a local-first MVP for iOS and Android. Trip information is stored on the device; the app does not currently use a backend, accounts, or in-app AI planning.

## What you can do

- Create a trip with a destination, start date, and end date.
- Browse saved trips on the home screen. Current and upcoming trips are shown first, followed by past trips.
- Open a trip to see its dates and itinerary.
- Add activities with a title, date, and optional time. Activity dates must fall within the trip.
- Edit, complete, or delete activities.
- Delete a trip and all of its activities.
- Keep trip data between launches with on-device storage.

Forms validate required fields and date ranges. The app provides loading, empty, and storage-error states, including a retry option when saved data cannot be read.

## Technology

- [Expo](https://expo.dev/) SDK 58 and [React Native](https://reactnative.dev/)
- TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) for local persistence
- Expo UI date and time pickers

## Requirements

- Node.js compatible with the installed Expo SDK
- npm
- [Expo Go](https://expo.dev/go) on a device, or an iOS Simulator / Android Emulator

## Get started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or use the Expo CLI prompts to open an available simulator or emulator. For platform-specific development, start with `npm run ios` or `npm run android` when the corresponding simulator or emulator is configured. Expo Go is the supported preview target; this repository does not include generated native `ios/` or `android/` projects.

## Project structure

```text
src/
  app/                  Expo Router screens and navigation layout
    index.tsx           Home and saved trips
    create-trip.tsx     Create trip form
    trips/[id].tsx      Trip details and activities
  components/           Shared interface components
  constants/            Theme and design tokens
  contexts/             Trip state and persistence
  data/                 Trip and activity types and helpers
assets/                 App icons, splash art, and other bundled assets
```

Trip records and activities are managed in the trips context. The context loads and validates stored records on startup and writes changes to AsyncStorage. Dates are represented as calendar-day keys so trip-day comparisons do not depend on the device's time zone.

## Development checks

```bash
npx tsc --noEmit
npx eslint . --max-warnings=0
```

You can also export a JavaScript bundle for either platform:

```bash
npx expo export --platform ios
npx expo export --platform android
```

## AI-assisted development

OpenAI Codex is used as an AI coding agent during development to help inspect the project, plan work, implement changes, and run checks. PocketTrip is AI-assisted software development; Codex has contributed to the code and documentation. The current app itself does not call an AI service, send trip data to one, or generate itineraries.

## Current scope

PocketTrip is intentionally local-only at this stage. There is no account system, cloud synchronization, shared itinerary, or backend. Data is stored on the device, so it is not synchronized across devices. The app currently supports manually entered trips and activities.

## License

See [LICENSE](LICENSE).
