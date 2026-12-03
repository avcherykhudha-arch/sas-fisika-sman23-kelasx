export type TopicGroup =
  | 'Besaran dan Satuan'
  | 'Dimensi'
  | 'Pengukuran'
  | 'Energi Alternatif';

export type QuestionType = 'matematis' | 'teoritis';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type ClassOption = 'X-6' | 'X-7' | 'X-8' | 'X-9' | 'X-10';

export type CaliperPartId =
  | 'outside-jaws'
  | 'inside-jaws'
  | 'depth-probe'
  | 'main-scale'
  | 'vernier-scale';

export type MicrometerPartId =
  | 'anvil'
  | 'spindle'
  | 'sleeve'
  | 'thimble'
  | 'ratchet'
  | 'lock';

export type VisualStimulus =
  | {
      kind: 'caliper';
      title: string;
      caption: string;
      readingCm: number;
      mode?: 'single' | 'compare';
      secondReadingCm?: number;
      labelA?: string;
      labelB?: string;
      numberedParts?: boolean;
      highlightPart?: CaliperPartId;
    }
  | {
      kind: 'micrometer';
      title: string;
      caption: string;
      readingMm: number;
      mode?: 'single' | 'compare';
      secondReadingMm?: number;
      labelA?: string;
      labelB?: string;
      numberedParts?: boolean;
      highlightPart?: MicrometerPartId;
    }
  | {
      kind: 'table';
      title: string;
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      kind: 'diagram';
      title: string;
      caption?: string;
      variant:
        | 'lab-measurement'
        | 'si-base-map'
        | 'dimension-flow'
        | 'formula-balance'
        | 'unit-conversion'
        | 'wind-chart'
        | 'biomass-chart'
        | 'geothermal-chart'
        | 'deforestation-chart'
        | 'energy-mix-chart';
      chartData?: Array<{
        label: string;
        value: number;
        secondaryValue?: number;
        unit?: string;
      }>;
      diagramNotes?: string[];
      formulas?: string[];
    }
  | {
      kind: 'image';
      title: string;
      caption: string;
      src: string;
      alt: string;
    };

export type OptionVisual =
  | { kind: 'caliper'; readingCm: number }
  | { kind: 'micrometer'; readingMm: number };

export interface ExplanationData {
  basicConcept: string;
  knownInfo: string[];
  askedInfo: string;
  mainFormula: string;
  systematicSteps: string[];
  substitution: string;
  calculation: string;
  finalResult: string;
  optionAnalysis: Record<OptionKey, string>;
  formulaHighlights: string[];
  mrJoReminder: string;
}

export interface PhysicsQuestion {
  id: number;
  indicatorNumber: number;
  indicatorTitle: string;
  topic: TopicGroup;
  type: QuestionType;
  stimulusText: string;
  visual: VisualStimulus;
  question: string;
  options: Record<OptionKey, string>;
  optionVisuals?: Partial<Record<OptionKey, OptionVisual>>;
  correctAnswer: OptionKey;
  theoryFoundation: string;
  explanation: ExplanationData;
  narratorQuestionScript: string;
  narratorExplanationScript: string;
}

export interface StudentIdentity {
  fullName: string;
  className: ClassOption;
}

export interface SavedProgress {
  student: StudentIdentity;
  answers: Record<number, OptionKey>;
  currentQuestionIndex: number;
  openExplanations: Record<number, boolean>;
  isSubmitted: boolean;
  submittedAt?: string;
  score?: number;
  updatedAt: string;
}

export interface TopicMastery {
  topic: TopicGroup;
  total: number;
  correct: number;
  answered: number;
  percentage: number;
  needsReview: boolean;
}

export interface AssessmentResult {
  student: StudentIdentity;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  finalScore: number;
  successPercentage: number;
  topicMastery: TopicMastery[];
  recommendedTopics: TopicGroup[];
}
