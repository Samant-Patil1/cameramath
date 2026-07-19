# CameraMath

A small ICSE-aligned study app for Class 10 Mathematics.

## Features

- Browse Previous Year Questions (PYQs) and question bank by chapter, topic, and year.
- Snap a photo of a printed math problem and get an ICSE-style step-by-step explanation.
- All explanations are generated locally in the browser — no API keys or internet required for solving.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:5173/practice.

## How the camera solver works

1. The browser camera captures the image.
2. Tesseract.js runs OCR locally to read the text.
3. A keyword classifier determines the math topic.
4. A native rule-based solver computes the answer and formats it in ICSE style.
5. The explanation is saved in the browser's localStorage.

## Supported problem types (MVP)

- GST calculation
- Quadratic equations
- Volume of a sphere
- Mean of a data set
- Single die probability
- Heights and distances (tower problems)

More topics can be added by extending the solver modules in `src/lib/solver/`.

## Build for production

```bash
npm run build
```

Static files are output to `dist/` and can be deployed to Vercel, Netlify,
or GitHub Pages.

## Tests

```bash
npm test
```
