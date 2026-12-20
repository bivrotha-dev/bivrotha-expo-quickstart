# Bivrotha Expo quickstart

A file-router Expo app (Expo Router) that sends consent-gated events with `@bivrotha/react-native`.

## What it shows

1. **Consent first.** `app/(tabs)/settings.tsx` is the consent screen; nothing is stored or sent before an answer, and the answer is kept by the app (`lib/bivrotha.ts`).
2. **Lifecycle.** `attachLifecycle` with `NetInfo`: `app_opened`, `app_backgrounded` (and a flush), deep links, and no sends while offline.
3. **Screens by route.** `useScreenTracking(usePathname(), useSegments())` in the root layout: `(tabs)/index`, then `listing/[id]` with `path` `/listing/42` or `/listing/43`.
4. **A flag.** `useFlag("home_hero", "control")` reads the variant once personalization is granted.
5. **Delivery when the app is closed.** `lib/background.ts` registers an OS background task that calls `backgroundFlush` with the app's stored consent.
6. **Push token.** `lib/push.ts` registers the install's token with `setPushToken(bv, token, "expo")` after the person allows notifications (Settings tab).
7. **Sessions.** Every event of a run carries one `context.sessionId`; a restart inside 30 minutes keeps it.

## Run

```sh
npm install
npx expo install --fix
# put your property's public key (bvp_...) in lib/bivrotha.ts, lib/background.ts and app.json,
# and add the `native` origin to the property
npx expo start
```

Open it in Expo Go (the package has no native code); the background task needs a development build to run for real. CI runs `expo-doctor`, `tsc --noEmit` and `expo export` for iOS and Android on the current and two previous Expo SDKs.
