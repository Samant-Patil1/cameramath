# CameraMath Visuals and Native Packaging Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a custom app icon, wrap the PWA as an Android APK with Capacitor, and generate SVG visual explanations for ICSE math problems.

**Architecture:** Keep the existing React PWA unchanged except for icon/manifest updates. Add Capacitor configuration and an `android/` project for APK builds. Add a `src/lib/visualizer/` module that maps solver topics to React SVG components. Provide an optional Python/FastAPI + ManimCE backend in `server/` for high-quality MP4 generation.

**Tech Stack:** React, TypeScript, Capacitor, Python, FastAPI, ManimCE, SVG/Canvas, Pillow (for icon generation).

---

## File Structure

| File | Responsibility |
|------|----------------|
| `scripts/generate-icon.py` | Generates custom SVG and PNG icons |
| `public/icon.svg` | Source brand icon |
| `public/icon-192.png` | 192×192 PWA icon |
| `public/icon-512.png` | 512×512 PWA icon |
| `public/manifest.json` | Updated PWA manifest with new icons |
| `index.html` | Updated favicon link |
| `capacitor.config.ts` | Capacitor configuration |
| `android/` | Capacitor-generated Android project |
| `src/lib/visualizer/types.ts` | Visualizer type definitions |
| `src/lib/visualizer/dispatch.ts` | Maps topic to visualizer component |
| `src/components/visualizers/TrigVisualizer.tsx` | Right-angle triangle diagram |
| `src/components/visualizers/GeometryVisualizer.tsx` | Triangle similarity / BPT diagram |
| `src/components/visualizers/MensurationVisualizer.tsx` | Sphere/cylinder/cone diagram |
| `src/components/visualizers/AlgebraVisualizer.tsx` | Quadratic parabola plot |
| `src/components/visualizers/StatisticsVisualizer.tsx` | Dot/bar plot |
| `src/components/ExplanationView.tsx` | Updated to show visual toggle |
| `tests/visualizer.test.ts` | Dispatcher tests |
| `server/main.py` | FastAPI Manim video backend (optional) |
| `server/requirements.txt` | Python dependencies |
| `README.md` | Updated setup instructions |

---

## Task 1: Generate Custom Icon Assets

**Files:**
- Create: `scripts/generate-icon.py`
- Create: `public/icon.svg`
- Create: `public/icon-192.png`
- Create: `public/icon-512.png`

- [ ] **Step 1: Create scripts/generate-icon.py**

```python
from pathlib import Path
from PIL import Image, ImageDraw

SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="96" fill="#0f172a"/>
  <circle cx="256" cy="256" r="160" fill="none" stroke="#38bdf8" stroke-width="28"/>
  <path d="M256 128 L256 384 M128 256 L384 256 M173 173 L339 339 M339 173 L173 339" stroke="#38bdf8" stroke-width="28" stroke-linecap="round"/>
  <text x="256" y="296" font-size="192" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-weight="bold">∑</text>
</svg>'''


def svg_to_png(svg_text: str, size: int, output: Path):
    # Render SVG using cairosvg if available, else draw a fallback
    try:
        import cairosvg
        png = cairosvg.svg2png(bytestring=svg_text.encode(), output_width=size, output_height=size)
        with open(output, 'wb') as f:
            f.write(png)
        return
    except Exception:
        pass

    img = Image.new('RGBA', (size, size), (15, 23, 42, 255))
    draw = ImageDraw.Draw(img)
    margin = size // 8
    draw.rounded_rectangle([margin, margin, size - margin, size - margin], radius=size // 12, outline=(56, 189, 248, 255), width=size // 20)
    draw.line([(size // 2, margin * 2), (size // 2, size - margin * 2)], fill=(56, 189, 248, 255), width=size // 20)
    draw.line([(margin * 2, size // 2), (size - margin * 2, size // 2)], fill=(56, 189, 248, 255), width=size // 20)
    img.save(output)


def main():
    root = Path(__file__).parent.parent
    public = root / 'public'
    public.mkdir(exist_ok=True)

    (public / 'icon.svg').write_text(SVG)
    svg_to_png(SVG, 192, public / 'icon-192.png')
    svg_to_png(SVG, 512, public / 'icon-512.png')
    print('Icons generated in public/')


if __name__ == '__main__':
    main()
```

- [ ] **Step 2: Install Pillow and generate icons**

```bash
cd /Users/yallappah/cameramath
python3 -m venv .venv-icon
source .venv-icon/bin/activate
pip install Pillow cairosvg
python scripts/generate-icon.py
```

Expected: `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png` created.

- [ ] **Step 3: Commit**

```bash
git add scripts/generate-icon.py public/icon.svg public/icon-192.png public/icon-512.png
git commit -m "feat: add custom generated app icon"
```

---

## Task 2: Update Manifest and Favicon

**Files:**
- Modify: `public/manifest.json`
- Modify: `index.html`

- [ ] **Step 1: Update public/manifest.json**

```json
{
  "name": "CameraMath – ICSE Class 10",
  "short_name": "CameraMath",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#0f172a",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    },
    {
      "src": "/icon.svg",
      "sizes": "any",
      "type": "image/svg+xml"
    }
  ]
}
```

- [ ] **Step 2: Update index.html favicon**

Replace:
```html
<link rel="icon" type="image/svg+xml" href="/vite.svg" />
```

With:
```html
<link rel="icon" type="image/svg+xml" href="/icon.svg" />
```

- [ ] **Step 3: Build and verify**

```bash
npm run build
```

Expected: build succeeds and `dist/` contains the new icons.

- [ ] **Step 4: Commit**

```bash
git add public/manifest.json index.html
git commit -m "chore: update manifest and favicon for custom icon"
```

---

## Task 3: Add Capacitor and Android Project

**Files:**
- Modify: `package.json`
- Create: `capacitor.config.ts`
- Create: `android/` directory

- [ ] **Step 1: Install Capacitor dependencies**

```bash
cd /Users/yallappah/cameramath
npm install @capacitor/core @capacitor/cli @capacitor/android
npm install -D @capacitor/assets
```

- [ ] **Step 2: Create capacitor.config.ts**

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.samantpatil.cameramath',
  appName: 'CameraMath',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
```

- [ ] **Step 3: Update package.json scripts**

Add to `scripts`:

```json
{
  "android:sync": "npm run build && cap sync android",
  "android:open": "cap open android",
  "android:build": "npm run android:sync && cd android && ./gradlew assembleDebug"
}
```

- [ ] **Step 4: Add Android platform**

```bash
npx cap add android
```

Expected: `android/` directory created.

- [ ] **Step 5: Copy assets and sync**

```bash
npm run android:sync
```

Expected: Capacitor copies web assets into `android/app/src/main/assets/public/`.

- [ ] **Step 6: Commit**

```bash
git add package.json capacitor.config.ts android/
git commit -m "feat: add Capacitor Android project"
```

---

## Task 4: Build Debug APK

**Files:**
- No new files; uses `android/` project

- [ ] **Step 1: Ensure Android SDK and Java are available**

```bash
java -version
which sdkmanager || echo "Android SDK not found"
```

If missing, document in README.

- [ ] **Step 2: Build debug APK**

```bash
cd /Users/yallappah/cameramath/android
./gradlew assembleDebug
```

Expected: APK generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

- [ ] **Step 3: Verify APK exists**

```bash
ls -lh /Users/yallappah/cameramath/android/app/build/outputs/apk/debug/app-debug.apk
```

Expected: file exists.

- [ ] **Step 4: Commit only build docs, not the APK**

Do not commit the APK. Add `.gitignore` entries:

```bash
echo "android/app/build/" >> .gitignore
```

```bash
git add .gitignore
git commit -m "chore: ignore Android build artifacts"
```

---

## Task 5: Visualizer Types and Dispatcher

**Files:**
- Create: `src/lib/visualizer/types.ts`
- Create: `src/lib/visualizer/dispatch.ts`
- Create: `tests/visualizer.test.ts`

- [ ] **Step 1: Write failing dispatcher test**

Create `tests/visualizer.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { getVisualizer } from '../src/lib/visualizer/dispatch';

describe('getVisualizer', () => {
  it('returns trigonometry visualizer', () => {
    const v = getVisualizer('trigonometry', 'heights-distances');
    expect(v).toBeDefined();
    expect(v?.type).toBe('svg');
  });

  it('returns undefined for unsupported topic', () => {
    const v = getVisualizer('commercial-math', 'gst');
    expect(v).toBeUndefined();
  });
});
```

Run:
```bash
npx vitest run tests/visualizer.test.ts
```

Expected: FAIL.

- [ ] **Step 2: Create src/lib/visualizer/types.ts**

```typescript
import type { ComponentType } from 'react';
import type { SolverResult } from '../solver/types';

export interface VisualizerProps {
  problem: SolverResult;
}

export interface VisualSpec {
  type: 'svg';
  component: ComponentType<VisualizerProps>;
}
```

- [ ] **Step 3: Create src/lib/visualizer/dispatch.ts**

```typescript
import type { VisualSpec } from './types';
import TrigVisualizer from '../../components/visualizers/TrigVisualizer.tsx';
import GeometryVisualizer from '../../components/visualizers/GeometryVisualizer.tsx';
import MensurationVisualizer from '../../components/visualizers/MensurationVisualizer.tsx';
import AlgebraVisualizer from '../../components/visualizers/AlgebraVisualizer.tsx';
import StatisticsVisualizer from '../../components/visualizers/StatisticsVisualizer.tsx';

const map: Record<string, Record<string, VisualSpec>> = {
  trigonometry: {
    'heights-distances': { type: 'svg', component: TrigVisualizer },
  },
  geometry: {
    similarity: { type: 'svg', component: GeometryVisualizer },
  },
  mensuration: {
    sphere: { type: 'svg', component: MensurationVisualizer },
    cylinder: { type: 'svg', component: MensurationVisualizer },
    cone: { type: 'svg', component: MensurationVisualizer },
  },
  algebra: {
    'quadratic-equations': { type: 'svg', component: AlgebraVisualizer },
  },
  statistics: {
    'mean-median-mode': { type: 'svg', component: StatisticsVisualizer },
  },
};

export function getVisualizer(chapterId: string, topicId: string): VisualSpec | undefined {
  return map[chapterId]?.[topicId];
}
```

- [ ] **Step 4: Create stub visualizer components**

Create minimal stubs so the dispatcher compiles:

`src/components/visualizers/TrigVisualizer.tsx`:
```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function TrigVisualizer({ problem }: VisualizerProps) {
  return <div>Trig visual for {problem.topic}</div>;
}
```

Create similar stubs for `GeometryVisualizer.tsx`, `MensurationVisualizer.tsx`, `AlgebraVisualizer.tsx`, `StatisticsVisualizer.tsx`.

- [ ] **Step 5: Run tests**

```bash
npx vitest run tests/visualizer.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/visualizer/ src/components/visualizers/ tests/visualizer.test.ts
git commit -m "feat: add visualizer dispatcher and stubs"
```

---

## Task 6: Trigonometry Visualizer

**Files:**
- Modify: `src/components/visualizers/TrigVisualizer.tsx`

- [ ] **Step 1: Implement SVG diagram**

```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function TrigVisualizer({ problem }: VisualizerProps) {
  const text = problem.steps.map((s) => s.body).join(' ');
  const distMatch = text.match(/(\d+(?:\.\d+)?)\s*m/);
  const angleMatch = text.match(/(\d+(?:\.\d+)?)\s*°/);
  const distance = distMatch ? Number(distMatch[1]) : 30;
  const angle = angleMatch ? Number(angleMatch[1]) : 60;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 200" className="w-full h-auto">
        <line x1="40" y1="170" x2="260" y2="170" stroke="#94a3b8" strokeWidth="2" />
        <line x1="40" y1="170" x2="40" y2="30" stroke="#38bdf8" strokeWidth="3" />
        <line x1="40" y1="30" x2="260" y2="170" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4" />
        <text x="150" y="190" fill="#94a3b8" fontSize="12" textAnchor="middle">{distance} m</text>
        <text x="20" y="100" fill="#38bdf8" fontSize="12" textAnchor="middle">h</text>
        <text x="60" y="165" fill="#fbbf24" fontSize="12">{angle}°</text>
        <circle cx="40" cy="170" r="20" fill="none" stroke="#fbbf24" strokeWidth="2" />
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Verify type check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/visualizers/TrigVisualizer.tsx
git commit -m "feat: add trigonometry visualizer"
```

---

## Task 7: Geometry and Mensuration Visualizers

**Files:**
- Modify: `src/components/visualizers/GeometryVisualizer.tsx`
- Modify: `src/components/visualizers/MensurationVisualizer.tsx`

- [ ] **Step 1: Implement GeometryVisualizer**

```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function GeometryVisualizer({ problem }: VisualizerProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 160" className="w-full h-auto">
        <polygon points="40,140 140,40 260,140" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <line x1="140" y1="40" x2="140" y2="140" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
        <text x="130" y="30" fill="#38bdf8" fontSize="12">A</text>
        <text x="30" y="155" fill="#38bdf8" fontSize="12">B</text>
        <text x="265" y="155" fill="#38bdf8" fontSize="12">C</text>
        <text x="145" y="100" fill="#fbbf24" fontSize="12">height</text>
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Implement MensurationVisualizer**

```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function MensurationVisualizer({ problem }: VisualizerProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 200 200" className="w-full h-auto">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#38bdf8" strokeWidth="3" />
        <line x1="100" y1="100" x2="180" y2="100" stroke="#fbbf24" strokeWidth="2" />
        <text x="130" y="120" fill="#fbbf24" fontSize="12">r</text>
        <text x="90" y="105" fill="#38bdf8" fontSize="12" textAnchor="middle">Sphere</text>
      </svg>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/visualizers/GeometryVisualizer.tsx src/components/visualizers/MensurationVisualizer.tsx
git commit -m "feat: add geometry and mensuration visualizers"
```

---

## Task 8: Algebra and Statistics Visualizers

**Files:**
- Modify: `src/components/visualizers/AlgebraVisualizer.tsx`
- Modify: `src/components/visualizers/StatisticsVisualizer.tsx`

- [ ] **Step 1: Implement AlgebraVisualizer**

```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function AlgebraVisualizer({ problem }: VisualizerProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 160" className="w-full h-auto">
        <line x1="20" y1="130" x2="280" y2="130" stroke="#94a3b8" strokeWidth="2" />
        <line x1="40" y1="140" x2="40" y2="20" stroke="#94a3b8" strokeWidth="2" />
        <path d="M 60 110 Q 150 20 240 110" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="270" y="145" fill="#94a3b8" fontSize="12">x</text>
        <text x="25" y="25" fill="#94a3b8" fontSize="12">y</text>
        <text x="130" y="50" fill="#38bdf8" fontSize="12">parabola</text>
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Implement StatisticsVisualizer**

```tsx
import type { VisualizerProps } from '../../lib/visualizer/types';

export default function StatisticsVisualizer({ problem }: VisualizerProps) {
  const data = [5, 7, 9, 11, 13];
  const max = Math.max(...data);
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h3 className="font-semibold mb-2">Visual</h3>
      <svg viewBox="0 0 300 160" className="w-full h-auto">
        {data.map((value, i) => {
          const height = (value / max) * 100;
          const x = 40 + i * 50;
          return (
            <g key={i}>
              <rect x={x} y={130 - height} width="30" height={height} fill="#38bdf8" />
              <text x={x + 15} y={145} fill="#94a3b8" fontSize="10" textAnchor="middle">{value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/visualizers/AlgebraVisualizer.tsx src/components/visualizers/StatisticsVisualizer.tsx
git commit -m "feat: add algebra and statistics visualizers"
```

---

## Task 9: Integrate Visual Toggle into ExplanationView

**Files:**
- Modify: `src/components/ExplanationView.tsx`
- Modify: `src/types.ts` (optional: add topic/chapter to CameraExplanation if needed)

- [ ] **Step 1: Update ExplanationView.tsx**

```tsx
import { useState } from 'react';
import type { CameraExplanation } from '../types';
import { getVisualizer } from '../lib/visualizer/dispatch';

interface ExplanationViewProps {
  explanation: CameraExplanation;
  chapterId?: string;
  topicId?: string;
}

export default function ExplanationView({ explanation, chapterId, topicId }: ExplanationViewProps) {
  const [showVisual, setShowVisual] = useState(false);
  const visual = chapterId && topicId ? getVisualizer(chapterId, topicId) : undefined;
  const VisualComponent = visual?.component;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h2 className="text-lg font-bold mb-2">{explanation.topic}</h2>
      <div className="space-y-3">
        {explanation.steps.map((step, i) => (
          <div key={i} className="border-l-2 border-blue-500 pl-3">
            {step.title && <p className="text-blue-400 text-sm font-medium">{step.title}</p>}
            <p className="text-slate-300 whitespace-pre-wrap">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-800">
        <p className="text-emerald-400 font-semibold">Final Answer: {explanation.finalAnswer}</p>
      </div>
      <div className="mt-2">
        <p className="text-sm text-slate-400">
          <span className="font-semibold text-slate-300">Marks distribution:</span>{' '}
          {explanation.marksDistribution}
        </p>
      </div>
      {VisualComponent && (
        <>
          <button
            onClick={() => setShowVisual((s) => !s)}
            className="mt-4 text-sm text-blue-400 hover:text-blue-300"
          >
            {showVisual ? 'Hide visual' : 'Show visual'}
          </button>
          {showVisual && (
            <VisualComponent problem={{ topic: explanation.topic, steps: explanation.steps, finalAnswer: explanation.finalAnswer, marksDistribution: explanation.marksDistribution }} />
          )}
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Pass chapterId/topicId from CameraScreen and SavedScreen**

In `CameraScreen.tsx` where `<ExplanationView explanation={explanation} />` is used, update to pass classifier result. Since the classifier is run inside `solve()`, the chapter/topic are not exposed on `CameraExplanation`. For now, re-run classify or store the IDs in state.

Simpler approach: update `CameraScreen` to keep `chapterId` and `topicId` in state when solving:

```tsx
const [topicIds, setTopicIds] = useState<{ chapterId: string; topicId: string } | null>(null);

const runSolve = () => {
  if (!recognizedText) return;
  const { chapterId, topicId } = classify(recognizedText);
  setTopicIds({ chapterId, topicId });
  const solverResult = solve(recognizedText);
  ...
};
```

Then pass them:
```tsx
{explanation && <ExplanationView explanation={explanation} chapterId={topicIds?.chapterId} topicId={topicIds?.topicId} />}
```

- [ ] **Step 3: Update SavedScreen similarly**

Saved explanations do not currently store chapterId/topicId. As a minimal fix, re-classify the recognized text when rendering saved items:

```tsx
import { classify } from '../lib/classifier';

// inside saved.map:
const { chapterId, topicId } = classify(explanation.recognizedText);
<ExplanationView explanation={explanation} chapterId={chapterId} topicId={topicId} />
```

- [ ] **Step 4: Type check and commit**

```bash
npx tsc --noEmit
```

```bash
git add src/components/ExplanationView.tsx src/screens/CameraScreen.tsx src/screens/SavedScreen.tsx
git commit -m "feat: integrate visual toggle into explanation view"
```

---

## Task 10: Optional Manim Video Backend

**Files:**
- Create: `server/main.py`
- Create: `server/requirements.txt`
- Create: `server/manim_scene.py`

- [ ] **Step 1: Create server/requirements.txt**

```text
fastapi
uvicorn
manim
pydantic
```

- [ ] **Step 2: Create server/manim_scene.py**

```python
from manim import *

class ExplanationScene(Scene):
    def __init__(self, steps, final_answer, **kwargs):
        self.steps = steps
        self.final_answer = final_answer
        super().__init__(**kwargs)

    def construct(self):
        title = Text("Step-by-step Explanation", font_size=36)
        title.to_edge(UP)
        self.play(Write(title))
        self.wait(0.5)

        y_pos = 2
        for step in self.steps[:4]:
            body = step.get('body', '')[:80]
            text = Text(body, font_size=20)
            text.move_to([0, y_pos, 0])
            self.play(Write(text))
            self.wait(0.5)
            y_pos -= 1

        final = Text(f"Answer: {self.final_answer}", font_size=28, color=GREEN)
        final.to_edge(DOWN)
        self.play(Write(final))
        self.wait(1)
```

- [ ] **Step 3: Create server/main.py**

```python
import os
import shutil
import uuid
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from manim_scene import ExplanationScene

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

OUTPUT_DIR = Path(__file__).parent / "media"


class RenderRequest(BaseModel):
    topic: str
    steps: list[dict]
    finalAnswer: str


@app.post("/render")
def render(req: RenderRequest):
    scene_id = str(uuid.uuid4())
    scene = ExplanationScene(req.steps, req.finalAnswer)
    scene.render()

    video_path = OUTPUT_DIR / "videos" / "1080p60" / "ExplanationScene.mp4"
    dest = OUTPUT_DIR / f"{scene_id}.mp4"
    shutil.move(str(video_path), str(dest))
    return {"videoUrl": f"/videos/{scene_id}.mp4"}


@app.get("/videos/{filename}")
def serve_video(filename: str):
    return FileResponse(OUTPUT_DIR / filename)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
```

- [ ] **Step 4: Add README instructions**

Add section:

```markdown
## Optional Manim video backend

1. Install Python 3.10+ and system dependencies for Manim.
2. Create a venv and install:
   ```bash
   cd server
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
4. In the app, tap "Generate video" to request an MP4.
```

- [ ] **Step 5: Commit**

```bash
git add server/ README.md
git commit -m "feat: add optional local Manim video backend"
```

---

## Task 11: Final Verification

- [ ] **Step 1: Run all tests**

```bash
npm test -- --run
```

Expected: all tests pass.

- [ ] **Step 2: Build PWA**

```bash
npm run build
```

Expected: `dist/` created.

- [ ] **Step 3: Sync Capacitor**

```bash
npm run android:sync
```

Expected: Android project updated with latest web assets.

- [ ] **Step 4: Build debug APK**

```bash
cd android && ./gradlew assembleDebug
```

Expected: `android/app/build/outputs/apk/debug/app-debug.apk` exists.

- [ ] **Step 5: Type check**

```bash
npx tsc --noEmit
```

Expected: no type errors.

- [ ] **Step 6: Commit any fixes**

```bash
git add .
git commit -m "chore: final verification for visuals and packaging"
```

---

## Self-Review

### Spec coverage

| Spec requirement | Implementing task |
|------------------|-------------------|
| Custom icon | Tasks 1, 2 |
| Android APK packaging | Tasks 3, 4 |
| SVG visual explanations | Tasks 5–9 |
| Optional Manim video backend | Task 10 |
| Documentation | Task 10 |

### Placeholder scan
- No TBD/TODO strings.
- All steps include exact file paths and code.

### Type consistency
- `VisualizerProps` uses `SolverResult` from `../solver/types` consistently.
- `VisualSpec` type matches the dispatcher map.
