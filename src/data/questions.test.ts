import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, validateQuestionBank } from './questions';
import { computeCaliperGeometry, computeMicrometerGeometry } from '../utils/instruments';

test('question bank passes all 50-question and 25-indicator structural validations', () => {
  const report = validateQuestionBank(QUESTIONS);
  assert.deepEqual(report.errors, []);
  assert.equal(report.valid, true);
  assert.equal(QUESTIONS.length, 50);
  assert.deepEqual(report.topicCounts, {
    'Besaran dan Satuan': 10,
    'Dimensi': 10,
    'Pengukuran': 18,
    'Energi Alternatif': 12,
  });
});

test('answer keys are proportionally balanced (10 each for A-E) without predictable cycle', () => {
  const report = validateQuestionBank(QUESTIONS);
  assert.deepEqual(report.keyDistribution, {
    A: 10,
    B: 10,
    C: 10,
    D: 10,
    E: 10,
  });

  // Ensure no run of 3 identical consecutive keys
  for (let i = 0; i < QUESTIONS.length - 2; i++) {
    const a = QUESTIONS[i].correctAnswer;
    const b = QUESTIONS[i + 1].correctAnswer;
    const c = QUESTIONS[i + 2].correctAnswer;
    assert.ok(!(a === b && b === c), `Found 3 consecutive identical answers at Q${i + 1}`);
  }
});

test('vernier caliper geometry aligns vernier coincidence line strictly with main scale', () => {
  const samples = [1.84, 2.38, 2.65, 2.83, 3.24, 3.47, 4.26, 5.28];
  for (const cm of samples) {
    const geo = computeCaliperGeometry(cm);
    assert.equal(geo.readingCm, cm);
    const coincidentPos = geo.vernierTickPositionsMm[geo.vernierIndex];
    assert.equal(coincidentPos, geo.coincidentMainScaleMm);
    assert.equal(
      Number((geo.mainScaleCm + geo.vernierIndex * 0.01).toFixed(2)),
      cm
    );
  }
});

test('micrometer geometry matches sleeve 0.5mm visibility and thimble division', () => {
  const samples = [
    { mm: 1.85, sleeve: 1.5, thimble: 35, half: true },
    { mm: 2.42, sleeve: 2.0, thimble: 42, half: false },
    { mm: 2.62, sleeve: 2.5, thimble: 12, half: true },
    { mm: 3.18, sleeve: 3.0, thimble: 18, half: false },
    { mm: 3.28, sleeve: 3.0, thimble: 28, half: false },
    { mm: 4.65, sleeve: 4.5, thimble: 15, half: true },
    { mm: 5.62, sleeve: 5.5, thimble: 12, half: true },
    { mm: 6.74, sleeve: 6.5, thimble: 24, half: true },
    { mm: 7.36, sleeve: 7.0, thimble: 36, half: false },
  ];
  for (const s of samples) {
    const geo = computeMicrometerGeometry(s.mm);
    assert.equal(geo.readingMm, s.mm);
    assert.equal(geo.sleeveVisibleMm, s.sleeve);
    assert.equal(geo.thimbleDivision, s.thimble);
    assert.equal(geo.hasHalfMmMark, s.half);
  }
});
