import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { OptionKey, StudentIdentity } from '../types/physics';
import {
  calculateAssessmentResult,
  loadSavedProgress,
  saveProgressToStorage,
  clearSavedProgress,
} from './assessment';
import { formatFormulaForSpeech } from './ttsNarrator';

const mockStudent: StudentIdentity = {
  fullName: 'Rafi Pratama',
  className: 'X-7',
};

test('scoring formula computes 2 points per correct answer up to 100', () => {
  const answers: Record<number, OptionKey> = {};
  // Answer first 25 correctly, next 10 wrongly, leave 15 blank
  QUESTIONS.forEach((q, idx) => {
    if (idx < 25) {
      answers[q.id] = q.correctAnswer;
    } else if (idx < 35) {
      const wrong: OptionKey = q.correctAnswer === 'A' ? 'B' : 'A';
      answers[q.id] = wrong;
    }
  });

  const result = calculateAssessmentResult(mockStudent, QUESTIONS, answers);
  assert.equal(result.totalQuestions, 50);
  assert.equal(result.correctCount, 25);
  assert.equal(result.wrongCount, 10);
  assert.equal(result.unansweredCount, 15);
  assert.equal(result.finalScore, 50);
  assert.equal(result.successPercentage, 50);
  assert.equal(result.topicMastery.length, 4);
  assert.ok(result.recommendedTopics.includes('Energi Alternatif'));
});

test('localStorage persistence saves, loads, and resets progress cleanly', () => {
  const store = new Map<string, string>();
  const memoryStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => store.clear(),
    key: () => null,
    length: 0,
  } as unknown as Storage;

  saveProgressToStorage(
    {
      student: mockStudent,
      answers: { 1: 'C', 2: 'A' },
      currentQuestionIndex: 4,
      openExplanations: { 1: true },
      isSubmitted: false,
      updatedAt: '2026-12-03T10:00:00.000Z',
    },
    memoryStorage
  );

  const loaded = loadSavedProgress(memoryStorage);
  assert.ok(loaded);
  assert.equal(loaded?.student.fullName, 'Rafi Pratama');
  assert.equal(loaded?.answers[1], 'C');
  assert.equal(loaded?.currentQuestionIndex, 4);

  clearSavedProgress(memoryStorage);
  const afterClear = loadSavedProgress(memoryStorage);
  assert.equal(afterClear, null);
});

test('formatFormulaForSpeech translates LaTeX physics formulas to natural Indonesian', () => {
  const spoken = formatFormulaForSpeech('v = \\frac{s}{t}');
  assert.equal(spoken, 'v sama dengan s dibagi t');

  const energySpoken = formatFormulaForSpeech('[M][L]^2[T]^{-2}');
  assert.ok(spoken.includes('sama dengan'));
  assert.ok(energySpoken.includes('kuadrat'));
  assert.ok(energySpoken.includes('pangkat minus dua'));
});
