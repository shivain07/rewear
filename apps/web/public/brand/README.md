# Rewear brand and app asset kit

Colours: Green #1F4D3A | Cream #F7F2E8 | Coral #F0784A
Wordmark font: Poppins (SIL Open Font License); the logo files use outlines, so no font install is needed.

## Folders
- 1-logo: horizontal, stacked and mark, in SVG and transparent PNG (color, on-dark, black, white)
- 2-website-and-pwa: web/PWA pack. The Next.js app uses these files via `app/manifest.ts` and `lib/brand/assets.ts` (URLs under `/brand/2-website-and-pwa/`). After updating icons here, adjust `assets.ts` only if paths change. `site.webmanifest` and `head-snippet.html` are reference copies.
- 3-google-play-android: play-store-icon-512, feature graphic, and res/ (merge into android/app/src/main/res)
- 4-app-store-ios: replace AppIcon.appiconset in Xcode's Assets.xcassets; app-store-icon-1024 is a spare flat copy
- 5-capacitor-sources: if you wrap the site with Capacitor, copy assets/ into the project and run `npx @capacitor/assets generate`
- 6-store-listing: draft text, screenshot sizes, checklist

## Turning the website into an app
1. PWA: needs HTTPS and the manifest (included). Add a service worker for offline support (not included).
2. Google Play: PWABuilder or Bubblewrap can package a PWA. Host the /.well-known/assetlinks.json file they give you.
3. Apple: wrap with Capacitor or similar; needs a Mac with Xcode (or a cloud build service).
   Apple guideline 4.2 rejects apps that are just a website in a shell, so add app-like features.
4. Accounts: Google Play is a one-time $25; Apple Developer is $99 per year.
   New personal Google accounts must run a closed test with 12 testers for 14 days before going public.

## Before you commit to the name
Other apps and trademark filings already use "ReWear". Search both stores and your country's trademark register.
