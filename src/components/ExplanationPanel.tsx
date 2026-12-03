import React from 'react';
import { OptionKey, PhysicsQuestion } from '../types/physics';
import { MathFormulaBlock, MathText } from './MathText';
import { BookOpen, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';

interface ExplanationPanelProps {
  question: PhysicsQuestion;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ question }) => {
  const { explanation, correctAnswer, options } = question;

  return (
    <section
      aria-label={`Pembahasan Soal ${question.id}`}
      className="mt-5 rounded-2xl border border-teal-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <div className="flex items-center gap-2 text-teal-800">
          <BookOpen className="h-5 w-5 shrink-0" />
          <h3 className="text-base font-bold sm:text-lg">
            Pembahasan Lengkap Soal {question.id}
          </h3>
        </div>
        <div className="text-xs font-semibold text-slate-500">
          Indikator {question.indicatorNumber} · {question.indicatorTitle}
        </div>
      </div>

      <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
        {/* 1. Jawaban Benar */}
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>1. JAWABAN BENAR: OPSI {correctAnswer}</span>
          </div>
          <div className="mt-1.5 font-medium text-slate-900">
            <MathText text={options[correctAnswer]} />
          </div>
        </div>

        {/* 2. Konsep Dasar */}
        <div>
          <h4 className="text-xs font-bold tracking-wide text-slate-900">
            2. KONSEP DASAR
          </h4>
          <p className="mt-1">
            <MathText text={explanation.basicConcept} />
          </p>
        </div>

        {/* 3 & 4. Diketahui & Ditanyakan */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <h4 className="text-xs font-bold tracking-wide text-slate-900">
              3. INFORMASI YANG DIKETAHUI
            </h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
              {explanation.knownInfo.map((item, idx) => (
                <li key={idx}>
                  <MathText text={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <h4 className="text-xs font-bold tracking-wide text-slate-900">
              4. HAL YANG DITANYAKAN
            </h4>
            <p className="mt-1.5">
              <MathText text={explanation.askedInfo} />
            </p>
          </div>
        </div>

        {/* 5. Rumus Utama */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <h4 className="text-xs font-bold tracking-wide text-slate-900">
            5. RUMUS UTAMA
          </h4>
          <div className="mt-1">
            <MathFormulaBlock formula={explanation.mainFormula} />
          </div>
        </div>

        {/* 6. Penyelesaian Sistematis */}
        <div>
          <h4 className="text-xs font-bold tracking-wide text-slate-900">
            6. PENYELESAIAN SISTEMATIS
          </h4>
          <ol className="mt-1.5 list-decimal space-y-1.5 pl-5">
            {explanation.systematicSteps.map((step, idx) => (
              <li key={idx}>
                <MathText text={step} />
              </li>
            ))}
          </ol>
        </div>

        {/* 7 & 8. Substitusi & Perhitungan */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <h4 className="text-xs font-bold tracking-wide text-slate-900">
              7. SUBSTITUSI ANGKA / DATA
            </h4>
            <div className="mt-1.5 overflow-x-auto">
              <MathText text={explanation.substitution} />
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <h4 className="text-xs font-bold tracking-wide text-slate-900">
              8. PERHITUNGAN & ANALISIS
            </h4>
            <div className="mt-1.5 overflow-x-auto">
              <MathText text={explanation.calculation} />
            </div>
          </div>
        </div>

        {/* 9. Hasil Akhir */}
        <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3.5">
          <h4 className="text-xs font-bold tracking-wide text-teal-900">
            9. HASIL AKHIR
          </h4>
          <p className="mt-1 font-semibold text-slate-900">
            <MathText text={explanation.finalResult} />
          </p>
        </div>

        {/* 10. Analisis Opsi */}
        <div>
          <h4 className="text-xs font-bold tracking-wide text-slate-900">
            10. ANALISIS OPSI A–E
          </h4>
          <div className="mt-2 space-y-1.5">
            {OPTION_KEYS.map((key) => {
              const isCorrect = key === correctAnswer;
              return (
                <div
                  key={key}
                  className={`rounded-lg border px-3 py-2 text-xs sm:text-sm ${
                    isCorrect
                      ? 'border-teal-300 bg-teal-50/70 text-teal-950'
                      : 'border-slate-200 bg-slate-50/50 text-slate-700'
                  }`}
                >
                  <span className="font-bold">Opsi {key}: </span>
                  <MathText text={explanation.optionAnalysis[key]} />
                </div>
              );
            })}
          </div>
        </div>

        {/* 11. Highlights Rumus */}
        <div className="rounded-xl border border-slate-300 bg-slate-900 p-4 text-slate-50">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-300">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>11. HIGHLIGHTS RUMUS & KONSEP KUNCI</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-sm">
            {explanation.formulaHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-teal-400">•</span>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>

        {/* 12. MR JO Reminder */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-900">
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span>12. MR JO REMINDER</span>
          </div>
          <p className="mt-1.5 text-sm text-amber-950">
            <MathText text={explanation.mrJoReminder} />
          </p>
        </div>
      </div>
    </section>
  );
};
