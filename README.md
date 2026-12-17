# Forged By

The Forged By member app, built with Expo (React Native) and Expo Router.

## Run it on your phone

1. Install **Expo Go** from the App Store or Google Play.
2. On your computer, with Node 20+ installed:
   ```bash
   npm install
   npx expo start
   ```
3. Scan the QR code in the terminal with your phone's camera (iPhone) or the Expo Go app (Android).

## What's in it

- **Today**: week strip, today's session, nutrition and habits at a glance.
- **Train**: this week's plan, programmes, and the workout logger (sets, rest timer, form cues, add and delete sets).
- **Nutrition**: daily calories and macros, water, meals, add food by grams or servings.
- **Habits**: tick, edit, streak.
- **Community**: feed with posts, likes and comments.
- **You**: stats, best lifts, history, and per-exercise progress charts.

## Data

Everything is saved on the device for now. All reads and writes go through `src/data/repo.ts`.
To move to a database later, add a new class there with the same `load` and `save` methods and swap it in.
Sample content (exercises, sessions, programmes, foods, posts) lives in `src/data/seed.ts`.

## Layout

- `app/` screens and navigation (Expo Router)
- `src/components/` shared UI
- `src/store.tsx` app state
- `src/theme.ts` colours and fonts
