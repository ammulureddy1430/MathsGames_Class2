# Pehchaan Math Play - Class 2

Production-ready foundation for a Telangana SCERT Class 2 Mathematics mini-game platform.

## What Is Included

- React, TypeScript, Vite, Tailwind CSS, Framer Motion
- 20 SCERT-aligned units grouped into 8 learning worlds
- 80 JSON-driven game configurations, with 30+ visible playable entries
- Reusable game engine for tap-based choice, visual counting, place value, comparison, grouping, measurement, money, shapes, time, and data prompts
- LocalStorage progress tracking for plays, accuracy, hints, coins, stars, time spent, completed games, and attempts
- Teacher dashboard with skill mastery, weak areas, recommendations, topic completion, and learning analytics
- Reward system with confetti, coins, stars, encouraging feedback, and audio tones
- Voice guidance through browser speech synthesis
- English/Telugu localization hooks
- Offline-first service worker and app manifest
- Asset management layer through shared visual/icon mappings

## Commands

```bash
npm install
npm run dev
npm run build
```

## Architecture

```text
src/
  components/          Learner map, reusable game engine, dashboard, header, rewards
  context/             Progress provider backed by LocalStorage
  data/                Curriculum, worlds, units, game content, assets
  lib/                 Analytics, audio, i18n, storage
  types.ts             Shared TypeScript interfaces
public/
  sw.js                Offline cache
  manifest.webmanifest PWA metadata
```

## Adding Future Classes

Add a new curriculum file in `src/data`, reuse `GameContent`, `Unit`, and `World`, then point the app selectors at the new data. Game rendering stays reusable as long as the content maps to an existing `GameMode`; new modes can be added in `GameVisual` and `GameEngine`.

## Notes

The current implementation avoids typing for children. Primary learner interactions are large tap targets, with voice guidance and simple visual models for independent play.
