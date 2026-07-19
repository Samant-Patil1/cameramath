import { createWorker } from 'tesseract.js';

export interface OcrResult {
  text: string;
  confidence: number;
}

export function preprocessText(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
    .replace(/₹/g, 'Rs.')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function recognizeText(imageDataUrl: string): Promise<OcrResult> {
  const worker = await createWorker('eng');
  const {
    data: { text, confidence },
  } = await worker.recognize(imageDataUrl);
  await worker.terminate();
  return { text: preprocessText(text), confidence };
}
