import React, { useEffect, useState } from 'react';
import { OptionKey, PhysicsQuestion, StudentIdentity } from '../types/physics';
import { StimulusVisualRenderer } from './StimulusVisualRenderer';
import { ExplanationPanel } from './ExplanationPanel';
import { MathText } from './MathText';
import { VernierCaliperSVG } from './VernierCaliperSVG';
import { MicrometerSVG } from './MicrometerSVG';
import { mrJoNarrator, NarratorStatus } from '../utils/ttsNarrator';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Grid,
  LayoutDashboard,
  Pause,
  Play,
  RotateCcw,
  Send,
  Square,
  Volume2,
} from 'lucide-react';

interface QuizViewProps {
  student: StudentIdentity;
  questions: PhysicsQuestion[];
  currentIndex: number;
  answers: Record<number, OptionKey>;
  openExplanations: Record<number, boolean>;
  isSubmitted: boolean;
  onSelectAnswer: (questionId: number, option: OptionKey) => void;
  onChangeIndex: (newIndex: number) => void;
  onToggleExplanation: (questionId: number) => void;
  onBackToDashboard: () => void;
  onRequestSubmit: () => void;
  onRequestReset: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export const QuizView: React.FC<QuizViewProps> = ({
  student,
  questions,
  currentIndex,
  answers,
  openExplanations,
  isSubmitted,
  onSelectAnswer,
  onChangeIndex,
  onToggleExplanation,
  onBackToDashboard,
  onRequestSubmit,
  onRequestReset,
}) => {
  const [showNavigator, setShowNavigator] = useState(false);
  const [narratorStatus, setNarratorStatus] = useState<NarratorStatus>(() => ({
    state: 'idle',
    mode: null,
    questionId: null,
    voiceLabel: 'MR JO (Bahasa Indonesia)',
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  }));
  const [speechRate, setSpeechRate] = useState<number>(0.96);

  const currentQuestion = questions[currentIndex];
  const isExplanationOpen = Boolean(openExplanations[currentQuestion.id]);
  const selectedOption = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    const unsub = mrJoNarrator.subscribe(setNarratorStatus);
    return () => {
      unsub();
    };
  }, []);

  // Prevent overlapping audio when moving between questions
  useEffect(() => {
    mrJoNarrator.stop();
  }, [currentQuestion.id]);

  const handleSpeedChange = (rate: number) => {
    setSpeechRate(rate);
    mrJoNarrator.setRate(rate);
  };

  const handleListenQuestion = () => {
    const optionsScript = OPTION_KEYS.map(
      (k) => `Opsi ${k}: ${currentQuestion.options[k]}.`
    ).join(' ');
    const fullScript = `${currentQuestion.narratorQuestionScript} ${optionsScript}`;
    mrJoNarrator.speak(fullScript, 'question', currentQuestion.id);
  };

  const handleListenExplanation = () => {
    mrJoNarrator.speak(
      currentQuestion.narratorExplanationScript,
      'explanation',
      currentQuestion.id
    );
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 pb-48">
      {/* Slim Single-Row Sticky Top Header (<= 56px on mobile) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-display text-sm font-extrabold tracking-tight text-teal-800 sm:text-base">
              PHYSICS SAS X
            </span>
            <span className="hidden text-xs text-slate-400 md:inline">·</span>
            <span className="hidden truncate text-xs font-medium text-slate-600 md:inline">
              {student.fullName} ({student.className})
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </button>

            {!isSubmitted && (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 sm:px-3 whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">KUMPULKAN JAWABAN</span>
                <span className="sm:hidden">Kumpulkan</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3 pt-3.5 sm:px-6 sm:pt-5">
        {/* ALL INTERACTIVE WORKSPACE CONTROLS STRICTLY AT THE TOP OF THE PAGE */}
        <section
          aria-label="Kontrol Navigasi, Narator, dan Pembahasan"
          className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
        >
          {/* Row 1: Single-line Prev / Question Selector / Next */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onChangeIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              aria-label="Soal Sebelumnya"
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 sm:px-3.5 sm:text-sm whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Sebelumnya</span>
              <span className="sm:hidden">Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNavigator((v) => !v)}
              aria-expanded={showNavigator}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 font-mono-tabular text-xs font-bold text-teal-900 transition-colors hover:bg-teal-100 sm:flex-none sm:text-sm whitespace-nowrap"
            >
              <Grid className="h-4 w-4 shrink-0" />
              <span>
                Soal {currentQuestion.id}/50 ({answeredCount} Terjawab)
              </span>
              {showNavigator ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onChangeIndex(Math.min(questions.length - 1, currentIndex + 1))
              }
              disabled={currentIndex === questions.length - 1}
              aria-label="Soal Berikutnya"
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 sm:px-3.5 sm:text-sm whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Berikutnya</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Expandable Top Question Number Grid (1–50) */}
          {showNavigator && (
            <div className="mt-3 border-t border-slate-200 pt-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Pilih Nomor Soal (1–50)</span>
                <div className="flex items-center gap-3">
                  <span>Putih: Belum</span>
                  <span className="font-semibold text-teal-700">Tosca: Dijawab</span>
                  <span className="font-semibold text-amber-800">Kuning: Aktif</span>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                {questions.map((q, idx) => {
                  const isActive = idx === currentIndex;
                  const isAnswered = Boolean(answers[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        onChangeIndex(idx);
                        setShowNavigator(false);
                      }}
                      className={`min-h-[40px] rounded-lg font-mono-tabular text-xs font-bold transition-colors ${
                        isActive
                          ? 'border-2 border-slate-900 bg-amber-100 text-slate-900'
                          : isAnswered
                          ? 'border border-teal-600 bg-teal-600 text-white hover:bg-teal-700'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400'
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Row 2: MR JO Audio Narrator & Pembahasan + Reset (Compact Responsive) */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-bold text-slate-700">MR JO:</span>

              <button
                type="button"
                onClick={handleListenQuestion}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  narratorStatus.state === 'playing' && narratorStatus.mode === 'question'
                    ? 'border-teal-600 bg-teal-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 hover:bg-white'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Dengarkan Soal</span>
              </button>

              <button
                type="button"
                onClick={handleListenExplanation}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  narratorStatus.state === 'playing' && narratorStatus.mode === 'explanation'
                    ? 'border-teal-600 bg-teal-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 hover:bg-white'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Dengarkan Pembahasan</span>
              </button>

              {narratorStatus.state !== 'idle' && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      narratorStatus.state === 'playing'
                        ? mrJoNarrator.pause()
                        : mrJoNarrator.resume()
                    }
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap"
                  >
                    {narratorStatus.state === 'playing' ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Resume</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => mrJoNarrator.stop()}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 whitespace-nowrap"
                  >
                    <Square className="h-3.5 w-3.5" />
                    <span>Stop</span>
                  </button>
                </>
              )}

              <select
                aria-label="Kecepatan suara narator MR JO"
                value={speechRate}
                onChange={(e) => handleSpeedChange(Number(e.target.value))}
                className="min-h-[38px] rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
              >
                <option value={0.85}>0,85x</option>
                <option value={0.96}>1,0x</option>
                <option value={1.12}>1,12x</option>
              </select>
            </div>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleExplanation(currentQuestion.id)}
                aria-expanded={isExplanationOpen}
                className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors sm:flex-none whitespace-nowrap ${
                  isExplanationOpen
                    ? 'border border-slate-300 bg-slate-900 text-white hover:bg-slate-800'
                    : 'border border-teal-600 bg-teal-50 text-teal-900 hover:bg-teal-100'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* QUESTION CARD */}
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500">
            <span className="text-teal-800">Soal {currentQuestion.id} dari 50</span>
            <span aria-hidden="true">·</span>
            <span>Indikator {currentQuestion.indicatorNumber}: {currentQuestion.indicatorTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.topic}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">Soal {currentQuestion.type}</span>
          </div>

          {/* Stimulus Text */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
            <MathText text={currentQuestion.stimulusText} />
          </div>

          {/* Stimulus Visual */}
          <div className="mt-4">
            <StimulusVisualRenderer visual={currentQuestion.visual} />
          </div>

          {/* Question Prompt */}
          <h2 className="mt-5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
            <MathText text={currentQuestion.question} />
          </h2>

          {/* Options A-E */}
          <div className="mt-4 space-y-2.5" role="radiogroup" aria-label={`Pilihan Jawaban Soal ${currentQuestion.id}`}>
            {OPTION_KEYS.map((key) => {
              const isSelected = selectedOption === key;
              const optionVisual = currentQuestion.optionVisuals?.[key];
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isSubmitted}
                  onClick={() => onSelectAnswer(currentQuestion.id, key)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors sm:p-4 ${
                    isSelected
                      ? 'border-teal-600 bg-teal-50/75 text-slate-900 ring-1 ring-teal-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-slate-50/70'
                  } ${isSubmitted ? 'cursor-default' : ''}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-tabular text-xs font-bold ${
                      isSelected
                        ? 'bg-teal-700 text-white'
                        : 'border border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {key}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2.5 text-sm leading-relaxed">
                    <div>
                      <MathText text={currentQuestion.options[key]} />
                    </div>
                    {optionVisual?.kind === 'caliper' && (
                      <VernierCaliperSVG readingCm={optionVisual.readingCm} compact />
                    )}
                    {optionVisual?.kind === 'micrometer' && (
                      <MicrometerSVG readingMm={optionVisual.readingMm} compact />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </article>

        {/* Inline Explanation Directly Below Question Card */}
        {isExplanationOpen && <ExplanationPanel question={currentQuestion} />}

        {/* Generous Empty Ad-Safe Area at the Bottom (No buttons, no links, no interactive elements) */}
        <div className="h-40 sm:h-52" aria-hidden="true" />
      </main>
    </div>
  );
};
