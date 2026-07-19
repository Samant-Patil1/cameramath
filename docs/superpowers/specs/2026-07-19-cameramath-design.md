# CameraMath Design Specification

## 1. Overview

CameraMath is a small, ICSE-aligned study app for Class 10 Mathematics. It has two core modes:

1. **Practice mode** – browse Previous Year Questions (PYQs) and a curated question bank by chapter, topic, year, or marks.
2. **Camera mode** – take a photo of a printed math problem and receive an ICSE-style explanation generated entirely on the device: steps, formulas, final answer, and marks distribution.

The app is aimed at Indian students preparing for the ICSE Class 10 board exam and wants to mirror how ICSE expects answers to be written, without relying on external AI APIs.

## 2. Goals

- Provide fast, chapter-wise access to ICSE Class 10 Maths PYQs and extra practice questions.
- Help students understand how to present solutions in an exam-acceptable format.
- Use the device camera to lower the friction of getting help on a specific problem.
- Work on mobile and desktop without app-store installation.

## 3. Non-goals

- Cloud-based AI solvers for the camera feature.
- Native iOS/Android app store distribution for the MVP.
- User accounts, leaderboards, or long-term progress tracking for the MVP.
- Solving questions that require diagrams constructions for now (textual explanation only).

## 4. Research Findings

### 4.1 ICSE Class 10 Maths Syllabus
The 2025–26 CISCE syllabus has 7 main chapters for the 80-mark theory paper (2.5 hours) plus 20 marks of internal assessment. The seven chapters are:

1. **Commercial Mathematics**
   - GST, Banking (Recurring Deposit), Shares and Dividends
2. **Algebra**
   - Linear Inequations, Quadratic Equations, Ratio and Proportion, Factorisation of Polynomials, Matrices, AP/GP, Coordinate Geometry
3. **Geometry**
   - Similarity, Loci, Circles, Constructions
4. **Mensuration**
   - Cylinder, Cone, Sphere; combinations, melting/recasting, cost problems
5. **Trigonometry**
   - Identities, Heights and Distances
6. **Statistics**
   - Mean, Median, Mode, Histograms, Ogives
7. **Probability**
   - Random experiments, sample space, single-event probability

Source: [Jagran Josh ICSE Class 10 Maths Syllabus 2025-26](https://www.jagranjosh.com/articles/icse-class-10-maths-syllabus-2025-2026-pdf-download-1800001111-1)

### 4.2 Exam Pattern
- Theory: 80 marks (Section A – 40 marks, Section B – 40 marks)
- Internal Assessment: 20 marks
- Total: 100 marks

### 4.3 PYQ Sources
Freely available year-wise and chapter-wise papers can be found on:
- CISCE official website (cisce.org)
- Educart, Jagran Josh, SelfStudys, Oswaal Books
- icseboard.org, icsesolutions.com

For the MVP, questions will be stored as embedded JSON. A small seed set will be created manually; future iterations can import from PDFs or public datasets.

### 4.4 Camera + Native Solver Technology
- Modern browsers expose `navigator.mediaDevices.getUserMedia` for camera access.
- [Tesseract.js](https://github.com/naptha/tesseract.js) runs OCR locally in the browser using WebAssembly; no image leaves the device.
- A custom, rule-based **Native Solver Engine** interprets the recognized text, classifies the problem type, computes the answer, and formats the response in ICSE style.
- [mathjs](https://mathjs.org/) handles arithmetic, algebra, and expression evaluation for the solver modules.

## 5. Architecture Approaches Considered

### Approach A – Web PWA with Native Solver Engine **(Recommended)**
- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router.
- Camera: browser `getUserMedia` + `<canvas>` capture.
- OCR: Tesseract.js running locally in the browser.
- Solver: custom rule-based engine with per-topic modules and a classifier.
- Data: static JSON files committed in the repo.
- Storage: `localStorage` for recent camera queries.
- **Pros:** fully offline for camera explanations, no API keys or rate limits, strong privacy, easy deployment.
- **Cons:** OCR accuracy depends on image quality; solver coverage must be built topic by topic.

### Approach B – React Native / Expo
- True native camera and store distribution.
- **Pros:** smoother camera experience, can work offline for some features.
- **Cons:** more setup, store approvals, harder to iterate, requires native tooling.

### Approach C – Full-Stack Web with Python Backend
- FastAPI backend handles file uploads, OCR, LLM calls, and question database.
- **Pros:** API keys stay secure, can scale heavier processing.
- **Cons:** backend hosting cost and complexity beyond MVP scope.

**Selected approach: A.** It delivers the requested features with the smallest surface area and zero backend maintenance.

## 6. Detailed Design

### 6.1 Tech Stack
- **Framework:** React 18 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **OCR:** Tesseract.js (`tesseract.js`)
- **Math engine:** mathjs (`mathjs`)
- **Solver:** custom native solver modules
- **State:** React hooks + `localStorage`
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library

### 6.2 Navigation & Screens
Bottom/tab navigation with three main routes:

1. **Practice** (`/practice`)
   - Chapter filter chips
   - Year filter (for PYQs)
   - Difficulty/Marks filter
   - Question list cards
   - Question detail with ICSE-style solution
2. **Camera** (`/camera`)
   - Live camera preview
   - Capture button
   - Preview/crop step
   - "Explain" button
   - Explanation result view
3. **Saved** (`/saved`)
   - Recent camera explanations stored locally
   - Favorite questions

### 6.3 Data Models

```typescript
interface Chapter {
  id: string;
  name: string;
  topics: Topic[];
  expectedWeightage?: number; // approximate marks
}

interface Topic {
  id: string;
  name: string;
}

interface Question {
  id: string;
  chapterId: string;
  topicId: string;
  year?: number;          // null for question-bank questions
  marks: number;
  type: 'short' | 'long' | 'very-long';
  questionText: string;
  solution: SolutionStep[];
  formulas: string[];
  tips?: string;
}

interface SolutionStep {
  title?: string;
  body: string;
}

interface CameraExplanation {
  id: string;
  imageDataUrl: string;
  recognizedText?: string;
  topic: string;
  steps: SolutionStep[];
  finalAnswer: string;
  marksDistribution: string;
  createdAt: number;
}
```

### 6.4 Native Solver Pipeline
1. **Capture** – user takes a photo.
2. **OCR** – Tesseract.js extracts text from the image locally.
3. **Review** – user can edit the recognized text before solving.
4. **Classify** – a lightweight classifier maps keywords and numbers to a chapter/topic.
5. **Solve** – the topic-specific solver computes the answer using mathjs and ICSE formulas.
6. **Format** – the formatter builds `CameraExplanation` with Given, Formula, Steps, Final Answer, and Marks Distribution.

Example classification keywords:
- "GST", "tax" → Commercial Mathematics / GST
- "quadratic", "x²" → Algebra / Quadratic Equations
- "sphere", "cylinder", "volume" → Mensuration
- "angle of elevation", "tower" → Trigonometry / Heights and Distances
- "mean", "median" → Statistics

### 6.5 Error Handling
- **Camera denied:** show a friendly message with browser permission instructions and a "paste text instead" fallback.
- **No camera detected:** offer file upload as fallback.
- **OCR failure / poor text:** let the user edit the recognized text manually and retry.
- **Unsupported problem type:** show a clear message listing supported topics and a manual text input fallback.
- **Empty photo:** disable the Explain button until a capture is available.

### 6.6 Security & Privacy
- No API keys are required; all camera explanations run on the device.
- Images and recognized text are never sent to an external server.
- Images captured for explanations are kept locally in `localStorage` unless the user clears saved data.

## 7. Testing Plan

- **Unit tests:**
  - Filtering questions by chapter, year, and marks.
  - Topic classifier accuracy for supported problem types.
  - Solver output for GST, quadratic equations, mensuration, probability, etc.
  - Local storage helpers.
- **Component tests:**
  - Question list renders filters correctly.
  - Camera screen shows permission instructions when denied.
  - Explanation view displays steps and final answer.
- **Manual tests:**
  - Camera capture on Android Chrome and iOS Safari.
  - Tesseract.js OCR quality for printed ICSE problems.
  - Native solver accuracy for seed questions.

## 8. Milestones

1. **M1 – Project scaffold + syllabus data**
   - Vite + React + Tailwind setup
   - `chapters.json` with full ICSE syllabus
2. **M2 – Practice mode**
   - Question list and detail views
   - Filters and search
3. **M3 – Camera mode UI**
   - Camera preview and capture
   - Preview and retake flow
4. **M4 – Native solver engine**
   - Tesseract.js OCR integration
   - Topic classifier
   - Per-topic solver modules
   - Formatter for ICSE-style explanations
   - Save explanation to local storage
5. **M5 – Polish & PWA**
   - PWA manifest, icons, offline shell
   - Final styling and responsive layout
   - README with setup instructions

## 9. Deployment

- Static hosting on Vercel or Netlify.
- Build command: `npm run build`
- Output directory: `dist`
- No API keys or environment variables required.
