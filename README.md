# Lava Lamps

Generative lava-lamp sketch built with Svelte, TypeScript, p5.js, and marching squares.

## Repository

- GitHub: [github.com/matterconi/lava_lamps](https://github.com/matterconi/lava_lamps)

## Features

- p5.js canvas embedded in a Svelte app
- Moving metaball-style circles
- Marching squares contour extraction
- Filled lava shapes with glowing contour lines
- TypeScript classes for circles, sketch setup, and contour rendering
- Lightweight Vite setup for fast iteration

## Tech Stack

- Svelte 5
- TypeScript
- Vite
- p5.js
- Marching squares

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run check
```

## Project Structure

```text
src/App.svelte              Svelte shell mounting the p5 sketch
src/lib/Sketch.ts           p5 setup and draw loop
src/lib/Circle.ts           Moving circle model
src/lib/MarchingSquares.ts  Contour and lava-shape rendering
```
