# CameraMath: Visual Explanations, App Icon, and Native Packaging Design

## 1. Overview

This spec adds three capabilities to CameraMath:

1. **Custom app/website icon** — a unique, generated brand mark (no pre-existing stock asset).
2. **Native Android packaging (APK)** — wrap the existing PWA into an installable Android app.
3. **Visual explanation generation** — produce pictures, simple animations, and optionally video explanations for solved problems.

The goal is to make explanations more intuitive for visual learners and to give students an easy way to install CameraMath as a phone app.

## 2. Current State

- CameraMath is a Vite + React PWA.
- It uses a placeholder `public/vite.svg` for the icon/manifest.
- It has no native Android build; there is currently **no APK**.
- Explanations are text-only (steps, formulas, final answer, marks distribution).

## 3. Feature 1: Custom Icon

### Design
- Generate a custom icon in both SVG and PNG (192×192, 512×512) formats.
- Theme: camera + mathematics. Visual concept: a stylized camera aperture/shutter forming the shape of the Greek sigma (∑) symbol, inside a rounded square.
- Color palette: dark slate background (`#0f172a`), cyan/blue accent (`#38bdf8`), white highlights.

### Files
- `public/icon.svg` — source SVG
- `public/icon-192.png` — 192×192 PNG
- `public/icon-512.png` — 512×512 PNG
- Update `public/manifest.json` to reference the new icons.
- Update `index.html` favicon link.

## 4. Feature 2: Android APK Packaging

### Clarification
There is no existing APK. Because CameraMath is a web PWA, an APK must be produced by wrapping the web app.

### Approach
Use **Capacitor** to wrap the PWA as an Android project.

**Why Capacitor:**
- Reuses the existing React web app with minimal changes.
- Generates a real Android Studio project that can build a signed APK/AAB.
- Supports camera, storage, and offline assets via native plugins.
- Easier than rewriting in React Native / Expo.

### Files/structure
- `capacitor.config.ts` — Capacitor configuration (app ID, web dir, server).
- `android/` — generated Android Studio project.
- `package.json` scripts updated for `cap sync`, `cap open android`, `cap build android`.
- `README.md` section: "Building the Android APK".

### Build output
- Signed APK/AAB will be built from `android/app/build/outputs/apk/release/`.
- The APK itself is a build artifact and is **not committed** to git; build instructions are committed instead.

## 5. Feature 3: Visual Explanation Generation

### Goal
For supported problem types, generate a visual diagram or animation that illustrates the solution.

### Scope for MVP
- **Static diagrams:** SVG/Canvas pictures for geometry, trigonometry, mensuration, and coordinate-geometry problems.
- **Simple animations:** CSS/Canvas step-by-step animations (e.g., a tower growing, a sphere filling with volume).
- **Optional high-quality video:** Local Python + ManimCE backend for MP4 generation (advanced, opt-in).

### Out of scope for MVP
- Full video generation for every problem type.
- 3D interactive scenes.

### Architecture

#### Layer 1: Visualizer dispatcher
A new module `src/lib/visualizer/` decides which visual generator to call based on the topic.

```typescript
interface VisualSpec {
  type: 'svg' | 'canvas-animation';
  component: React.ComponentType<{ problem: SolverResult }>;
}
```

#### Layer 2: Topic visualizers
- `geometry-visualizer.tsx` — triangle similarity diagrams, BPT diagrams.
- `trigonometry-visualizer.tsx` — right-angle triangle with tower/ground/hypotenuse, angle of elevation.
- `mensuration-visualizer.tsx` — sphere/cylinder/cone with radius and volume label.
- `algebra-visualizer.tsx` — parabola plot for quadratic equations.
- `statistics-visualizer.tsx` — simple bar/dot plot for mean/median.

#### Layer 3: Video generation (optional local backend)
A small Python FastAPI service in `server/` uses **ManimCE** to render MP4s from a JSON description of the problem.

- Endpoint: `POST /render` accepts `{ topic, steps, finalAnswer }`.
- Returns `{ videoUrl }` pointing to a generated file.
- Runs locally only; no cloud API.
- The web app calls it only when the user taps **“Generate video”**.

### UI changes
- `ExplanationView.tsx` gets a **"Show visual"** toggle.
- If a visualizer exists for the topic, render it below the text explanation.
- If video backend is available, show **"Generate video (Manim)"** button.

## 6. Data Flow

1. User captures/enters a problem.
2. OCR + classifier + solver produce `SolverResult`.
3. Formatter builds `CameraExplanation`.
4. Visualizer dispatcher looks up a visualizer for the topic.
5. If found, the visual component renders an SVG/Canvas animation.
6. If user requests video, the local Manim backend renders an MP4.

## 7. Error Handling

- **No visualizer for topic:** gracefully hide the "Show visual" toggle.
- **Manim not installed:** show "Video generation requires the local Manim backend. See README."
- **Icon generation:** ensure fallback to existing icon if generation fails.
- **APK build:** document required Android SDK, Java, and signing steps.

## 8. Testing Plan

- Unit tests for visualizer dispatcher.
- Component tests for at least one SVG visualizer.
- Manual test: build Android debug APK and install on device.
- Manual test: generate one Manim video locally.

## 9. Milestones

1. Generate custom icon assets and update manifest.
2. Add Capacitor Android project and build a debug APK.
3. Add SVG visualizers for geometry and trigonometry.
4. Add optional local Manim video backend.
5. Update README with icon, APK, and video instructions.

## 10. Deployment

- PWA remains deployable to Vercel/Netlify/GitHub Pages.
- APK is built locally or via GitHub Actions artifact.
- Manim backend runs locally; not deployed to cloud.
