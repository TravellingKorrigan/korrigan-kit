# Korrigan Kit

Shared code for the games of [Travelling Korrigan](https://travellingkorrigan.com): small, calm games that work offline, with no ads and no tracking.

Free to play. Offline. No ads.

## Use

In a game's `package.json`, pinned to a tag:

```json
"dependencies": {
  "@travellingkorrigan/kit": "github:TravellingKorrigan/korrigan-kit#v0.1.0"
}
```

```ts
import { createI18n } from '@travellingkorrigan/kit/i18n';
import { createLocalStore } from '@travellingkorrigan/kit/storage';
import { setupUpdates } from '@travellingkorrigan/kit/updates';
import { registerSW } from 'virtual:pwa-register';

export const i18n = createI18n({ en, fr, es });
export const store = createLocalStore('menhir-shepherd:');
setupUpdates({ registerSW });
```

```js
// vite.config.ts
import { buildInfo, contentSecurityPolicy } from '@travellingkorrigan/kit/vite';
export default defineConfig({ define: buildInfo(pkg.version), plugins: [contentSecurityPolicy(), VitePWA({ ... })] });
```

```js
// server.mjs
import { serveGame } from '@travellingkorrigan/kit/server';
serveGame({ title: 'Menhir Shepherd', root: new URL('./dist/', import.meta.url), umamiWebsiteId: '...' });
```

```json
"scripts": { "version:sync": "korrigan-sync-version" }
```

See `CLAUDE.md` for the full list.

## Publish on itch.io

`.github/workflows/itch.yml` is a reusable workflow: it tests and builds a game, then publishes `dist/` on its itch.io page with [butler](https://itch.io/docs/butler/), at the version in its `package.json`. In each game, `.github/workflows/itch.yml`:

```yaml
name: Publish on itch.io
on:
  push:
    branches: [main]
concurrency: itch
jobs:
  itch:
    uses: TravellingKorrigan/korrigan-kit/.github/workflows/itch.yml@v0.3.0
    with:
      game: TravellingKorrigan/menhir-mahjong
    secrets:
      BUTLER_API_KEY: ${{ secrets.BUTLER_API_KEY }}
```

The itch.io page must exist (kind: HTML), and the repository needs the `BUTLER_API_KEY` secret (an itch.io API key). Without it, the workflow builds but publishes nothing. butler runs only in CI: nothing of it ships in a game.

## Develop

```sh
npm install   # dependencies for working on the kit
npm run build # compile src/ to dist/; commit dist/ with every change (CI checks it matches)
npm test
npm run typecheck
```

## Licence

MIT. See `LICENSE`.
