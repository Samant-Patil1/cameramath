import type { CameraExplanation } from '../types';

const EXPLANATIONS_KEY = 'cameramath:explanations';

export function getSavedExplanations(): CameraExplanation[] {
  try {
    const raw = localStorage.getItem(EXPLANATIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CameraExplanation[];
  } catch {
    return [];
  }
}

export function saveExplanation(explanation: CameraExplanation): void {
  try {
    const list = getSavedExplanations();
    const updated = [explanation, ...list];
    localStorage.setItem(EXPLANATIONS_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}

export function deleteExplanation(id: string): void {
  try {
    const list = getSavedExplanations();
    const updated = list.filter((e) => e.id !== id);
    localStorage.setItem(EXPLANATIONS_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}
