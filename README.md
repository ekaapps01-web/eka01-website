# EKA01 Website

Multilingual Astro website starter for the EKA01 Android app portfolio.

## Languages
English (default), Spanish, French, German, Portuguese, Italian, Russian, Hebrew (RTL), Korean, Japanese and Simplified Chinese.

## Local preview
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local address shown.
4. Build with `npm run build`. The production output is `dist/`.

## Pages CMS
The `.pages.yml` file configures the `Applications` collection and `Website settings`.
Each app is one JSON file in `src/content/apps/`. Localized fields use Pages CMS field localization. Shared fields include icon, screenshots, Google Play URL, status and featured flag.

## Add an app
Use Pages CMS → Applications → New entry. The filename/slug becomes the app URL. Enter the English and translated text, upload the icon/screenshots, set status and add the Google Play URL.

## Important before launch
- Add verified app information and real assets.
- Review all translations with a fluent speaker before publication.
- Add final About, Contact and Privacy Policy content.
- Configure Cloudflare Pages with Git integration, build command `npm run build`, output directory `dist`.
- Do not commit passwords, signing keys, API tokens or other secrets.
