import { CONNECTION_SCENARIOS, NETWORK_DEVICES } from './missionData';
import { CROSSWORD_ENTRIES } from './crossword';

export type ScreenView =
  | 'title'
  | 'dashboard'
  | 'area1'
  | 'area2'
  | 'area3'
  | 'results';

export interface MissionProgress {
  area1Completed: boolean;
  area1Correct: number;
  area2Completed: boolean;
  area2Correct: number;
  area3Completed: boolean;
  area3Correct: number;
  area3HintsUsed: number;
}

export interface ScoreBreakdown {
  area1Correct: number;
  area1Total: number;
  area2Correct: number;
  area2Total: number;
  area3Correct: number;
  area3Total: number;
  totalCorrect: number;
  totalQuestions: number;
  finalScore: number;
  passed: boolean;
}

export const PASS_SCORE_THRESHOLD = 70;

export function createInitialProgress(): MissionProgress {
  return {
    area1Completed: false,
    area1Correct: 0,
    area2Completed: false,
    area2Correct: 0,
    area3Completed: false,
    area3Correct: 0,
    area3HintsUsed: 0,
  };
}

export function getCompletedStagesCount(progress: MissionProgress): number {
  let count = 0;
  if (progress.area1Completed) count += 1;
  if (progress.area2Completed) count += 1;
  if (progress.area3Completed) count += 1;
  return count;
}

export function canAccessArea(
  area: 'area1' | 'area2' | 'area3' | 'results',
  progress: MissionProgress
): boolean {
  if (area === 'area1') return true;
  if (area === 'area2') return progress.area1Completed;
  if (area === 'area3') return progress.area1Completed && progress.area2Completed;
  if (area === 'results') {
    return progress.area1Completed && progress.area2Completed && progress.area3Completed;
  }
  return false;
}

/**
 * Menghitung skor akhir skala 0-100 berdasarkan total jawaban benar dari
 * Area 1 (3 soal), Area 2 (5 pasangan), dan Area 3 TTS (9 kata).
 * Skor maksimal 100. Batas lulus "Misi Berhasil": >= 70.
 */
export function calculateScoreBreakdown(progress: MissionProgress): ScoreBreakdown {
  const area1Total = CONNECTION_SCENARIOS.length;
  const area2Total = NETWORK_DEVICES.length;
  const area3Total = CROSSWORD_ENTRIES.length;

  const area1Correct = Math.max(0, Math.min(area1Total, progress.area1Correct));
  const area2Correct = Math.max(0, Math.min(area2Total, progress.area2Correct));
  const area3Correct = Math.max(0, Math.min(area3Total, progress.area3Correct));

  const totalCorrect = area1Correct + area2Correct + area3Correct;
  const totalQuestions = area1Total + area2Total + area3Total;

  const finalScore =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return {
    area1Correct,
    area1Total,
    area2Correct,
    area2Total,
    area3Correct,
    area3Total,
    totalCorrect,
    totalQuestions,
    finalScore,
    passed: finalScore >= PASS_SCORE_THRESHOLD,
  };
}
