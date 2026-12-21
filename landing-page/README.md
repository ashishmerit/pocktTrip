# PocketTrip landing page

Standalone Next.js and Tailwind CSS landing site for the PocketTrip mobile app. It lives in its own directory and has an independent dependency manifest.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser. To create and run a production build:

```bash
npm run lint
npm run build
npm run start
```

## Pages

- `/` — responsive product landing page with app interface previews, feature overview, and inactive App Store / Google Play placeholders.
- `/privacy` — privacy policy draft based on the current device-local app behavior.
- `/terms` — terms of service draft for the current app scope.

The three phone visuals on the home page are UI previews made in HTML and CSS. They are not captured screenshots from a device. Legal drafts have explicit placeholders for operator, contact, age, jurisdiction, and release details; they need product-owner completion and qualified legal review before publication.

The mobile app currently stores trips and activities on-device with AsyncStorage. It does not include accounts, cloud sync, backend services, or runtime AI itinerary features. OpenAI Codex is used as an AI coding agent during development.
