# AL DALEL | الدليل

A bilingual Arabic/English community directory for MTA:SA commands, mods, maps, skins, intro images, and other resources.

## Features

- Arabic RTL and English LTR routes
- Responsive home page, navigation, and category pages
- Command reference with filtering and copy-to-clipboard
- Resource details, search, and contribution form
- Static export support for GitHub Pages
- Mock content included so the project runs without external services

## Requirements

- Node.js 20+
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production output can be built with `npm run build`.

## GitHub Pages

The included workflow builds the static site and deploys the `out` directory. Set `NEXT_PUBLIC_BASE_PATH` to the repository path (for example, `/al-dalel`) when building for a project site. A custom domain can use an empty base path.

## Supabase

The current app uses local mock data and does not require credentials. `supabase/schema.sql` contains the initial database schema for a future Supabase integration. Never commit service-role keys or other secrets.

## License

Community project for MTA:SA players. Not affiliated with Rockstar Games or Multi Theft Auto.
