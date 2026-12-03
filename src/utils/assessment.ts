import {
  AssessmentResult,
  OptionKey,
  PhysicsQuestion,
  SavedProgress,
  StudentIdentity,
  TopicGroup,
  TopicMastery,
} from '../types/physics';

export const TOPIC_ORDER: TopicGroup[] = [
  'Besaran dan Satuan',
  'Dimensi',
  'Pengukuran',
  'Energi Alternatif',
];

export const STORAGE_KEY = 'physics_sas_x_sman23_batam_v1';

export function calculateAssessmentResult(
  student: StudentIdentity,
  questions: PhysicsQuestion[],
  answers: Record<number, OptionKey>
): AssessmentResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<TopicGroup, { total: number; correct: number; answered: number }>();
  for (const topic of TOPIC_ORDER) {
    topicMap.set(topic, { total: 0, correct: 0, answered: 0 });
  }

  for (const q of questions) {
    const bucket = topicMap.get(q.topic)!;
    bucket.total += 1;

    const chosen = answers[q.id];
    if (!chosen) {
      unansweredCount += 1;
    } else {
      bucket.answered += 1;
      if (chosen === q.correctAnswer) {
        correctCount += 1;
        bucket.correct += 1;
      } else {
        wrongCount += 1;
      }
    }
  }

  const finalScore =
    totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(1)) : 0;

  const topicMastery: TopicMastery[] = TOPIC_ORDER.map((topic) => {
    const stat = topicMap.get(topic)!;
    const percentage = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    return {
      topic,
      total: stat.total,
      correct: stat.correct,
      answered: stat.answered,
      percentage,
      needsReview: percentage < 75,
    };
  });

  const recommendedTopics = topicMastery
    .filter((item) => item.needsReview)
    .map((item) => item.topic);

  return {
    student,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    finalScore,
    successPercentage: finalScore,
    topicMastery,
    recommendedTopics,
  };
}

export function loadSavedProgress(storage: Storage | null = getBrowserStorage()): SavedProgress | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedProgress;
    if (!parsed || !parsed.student || !parsed.student.fullName || !parsed.student.className) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveProgressToStorage(
  progress: SavedProgress,
  storage: Storage | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSavedProgress(storage: Storage | null = getBrowserStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

function getBrowserStorage(): Storage | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}
