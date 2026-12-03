import { OptionKey, PhysicsQuestion, TopicGroup } from '../types/physics';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { QUESTIONS_PART_3 } from './questionsPart3';
import { QUESTIONS_PART_4 } from './questionsPart4';
import { computeCaliperGeometry, computeMicrometerGeometry } from '../utils/instruments';

export const QUESTIONS: PhysicsQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
];

export interface ValidationReport {
  valid: boolean;
  errors: string[];
  keyDistribution: Record<OptionKey, number>;
  topicCounts: Record<TopicGroup, number>;
}

export function validateQuestionBank(questions: PhysicsQuestion[] = QUESTIONS): ValidationReport {
  const errors: string[] = [];
  const keyDistribution: Record<OptionKey, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  const topicCounts: Record<TopicGroup, number> = {
    'Besaran dan Satuan': 0,
    'Dimensi': 0,
    'Pengukuran': 0,
    'Energi Alternatif': 0,
  };

  if (questions.length !== 50) {
    errors.push(`Total questions must be 50, got ${questions.length}`);
  }

  const indicatorMap = new Map<number, { matematis: number; teoritis: number; titles: Set<string> }>();

  questions.forEach((q, idx) => {
    const expectedId = idx + 1;
    if (q.id !== expectedId) {
      errors.push(`Question at index ${idx} has id ${q.id}, expected ${expectedId}`);
    }

    if (!q.stimulusText || q.stimulusText.trim().length < 20) {
      errors.push(`Q${q.id}: stimulusText is missing or too short`);
    }

    if (!q.question || q.question.trim().length < 10) {
      errors.push(`Q${q.id}: question prompt is missing`);
    }

    const keys: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];
    const optionValues = new Set<string>();
    for (const k of keys) {
      const val = q.options[k];
      if (!val || !val.trim()) {
        errors.push(`Q${q.id}: option ${k} is empty`);
      } else {
        optionValues.add(val.trim());
      }
      if (!q.explanation.optionAnalysis[k]?.trim()) {
        errors.push(`Q${q.id}: explanation.optionAnalysis.${k} is empty`);
      }
    }
    if (optionValues.size !== 5) {
      errors.push(`Q${q.id}: duplicate option text detected`);
    }

    if (!keys.includes(q.correctAnswer)) {
      errors.push(`Q${q.id}: invalid correctAnswer ${q.correctAnswer}`);
    } else {
      keyDistribution[q.correctAnswer] += 1;
    }

    topicCounts[q.topic] += 1;

    // Validate 12-part explanation completeness
    const exp = q.explanation;
    if (
      !exp.basicConcept ||
      !exp.knownInfo.length ||
      !exp.askedInfo ||
      !exp.mainFormula ||
      !exp.systematicSteps.length ||
      !exp.substitution ||
      !exp.calculation ||
      !exp.finalResult ||
      !exp.formulaHighlights.length ||
      !exp.mrJoReminder
    ) {
      errors.push(`Q${q.id}: incomplete explanation structure`);
    }

    if (!q.narratorQuestionScript.trim() || !q.narratorExplanationScript.trim()) {
      errors.push(`Q${q.id}: narrator script missing`);
    }

    // Track indicators
    if (!indicatorMap.has(q.indicatorNumber)) {
      indicatorMap.set(q.indicatorNumber, { matematis: 0, teoritis: 0, titles: new Set() });
    }
    const ind = indicatorMap.get(q.indicatorNumber)!;
    ind[q.type] += 1;
    ind.titles.add(q.indicatorTitle);

    // Precision check for caliper & micrometer optionVisuals / visual stimuli
    if (q.visual.kind === 'caliper') {
      const geo = computeCaliperGeometry(q.visual.readingCm);
      if (Math.abs(geo.readingCm - q.visual.readingCm) > 0.0001) {
        errors.push(`Q${q.id}: caliper geometry mismatch`);
      }
    }
    if (q.visual.kind === 'micrometer') {
      const geo = computeMicrometerGeometry(q.visual.readingMm);
      if (Math.abs(geo.readingMm - q.visual.readingMm) > 0.0001) {
        errors.push(`Q${q.id}: micrometer geometry mismatch`);
      }
    }
  });

  if (indicatorMap.size !== 25) {
    errors.push(`Expected 25 unique indicators, found ${indicatorMap.size}`);
  }

  for (let i = 1; i <= 25; i++) {
    const entry = indicatorMap.get(i);
    if (!entry) {
      errors.push(`Indicator ${i} is missing`);
      continue;
    }
    if (entry.matematis !== 1 || entry.teoritis !== 1) {
      errors.push(
        `Indicator ${i} must have 1 matematis and 1 teoritis question, got matematis=${entry.matematis}, teoritis=${entry.teoritis}`
      );
    }
  }

  // Check proportional distribution (each option A-E should be between 8 and 12 out of 50)
  for (const k of ['A', 'B', 'C', 'D', 'E'] as OptionKey[]) {
    if (keyDistribution[k] < 8 || keyDistribution[k] > 12) {
      errors.push(`Key distribution imbalanced for ${k}: ${keyDistribution[k]}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    keyDistribution,
    topicCounts,
  };
}
