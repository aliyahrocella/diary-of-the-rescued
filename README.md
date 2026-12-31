# Diary of the Rescued

A lightweight, static interactive storybook for two fictional rescued cats. Built with Vite, React, TypeScript, and CSS. No backend or paid APIs are used.

## Run locally

```sh
npm install
npm run dev
```

## Story content

Story text and branch destinations live in `src/data/stories.ts`. Each node can point to a next page, offer choices, or mark an ending. Replace the current draft narration with approved scripts as they are finalized.

Narration UI is in `src/App.tsx`. Add recorded audio files under `src/assets` and connect them to story nodes when recordings are available; audio is not bundled yet.

The two original storybook illustrations are in `src/assets` and are generated artwork. They have been resized and compressed for web use.
