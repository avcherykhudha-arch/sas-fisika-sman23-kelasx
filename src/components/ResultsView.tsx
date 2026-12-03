import React, { useState } from 'react';
import { AssessmentResult, OptionKey, PhysicsQuestion } from '../types/physics';
import { ExplanationPanel } from './ExplanationPanel';
import { MathText } from './MathText';
import {
  Award,
  BookOpen,
  CheckCircle2,
  LayoutDashboard,
  RotateCcw,
  XCircle,
} from 'lucide-react';

interface ResultsViewProps {
  result: AssessmentResult;
  questions: PhysicsQuestion[];
  answers: Record<number, OptionKey>;
  onBackToDashboard: () => void;
  onReviewInQuiz: (questionIndex: number) => void;
  onRequestReset: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

export const ResultsView: React.FC<ResultsViewProps> = ({
  result,
  questions,
  answers,
  onBackToDashboard,
  onReviewInQuiz,
  onRequestReset,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});

  const toggleExpanded = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQuestions = questions.filter((q) => {
    const chosen = answers[q.id];
    if (filter === 'correct') return chosen === q.correctAnswer;
    if (filter === 'wrong') return Boolean(chosen) && chosen !== q.correctAnswer;
    if (filter === 'unanswered') return !chosen;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-48">
      {/* Slim Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <span className="font-display text-base font-extrabold tracking-tight text-teal-800 whitespace-nowrap">
            HASIL LATIHAN SAS FISIKA
          </span>
          <span className="hidden text-xs font-medium text-slate-600 sm:inline">
            {result.student.fullName} · Kelas {result.student.className}
          </span>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-7">
        {/* TOP ACTION STRIP (All page-level actions at the top) */}
        <section
          aria-label="Kontrol Halaman Hasil"
          className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>KEMBALI KE DASHBOARD</span>
            </button>
            <button
              type="button"
              onClick={() => onReviewInQuiz(0)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" />
              <span>BUKA MODE SOAL</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>RESET PROGRESS</span>
          </button>
        </section>

        {/* Score Summary Card */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center">
            <div>
              <div className="text-xs font-bold tracking-wide text-teal-700 uppercase">
                Laporan Penilaian Otomatis · SMA Negeri 23 Batam
              </div>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
                {result.student.fullName} — Kelas {result.student.className}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Bobot nilai 2 poin per jawaban benar (Skor maksimum 100).
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 px-5 py-3.5">
              <Award className="h-8 w-8 text-teal-700" />
              <div>
                <div className="text-xs font-semibold text-teal-800">Nilai Akhir</div>
                <div className="font-mono-tabular text-3xl font-extrabold text-teal-900">
                  {result.finalScore}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
              <div className="text-xs font-medium text-teal-800">Jawaban Benar</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-teal-700">
                {result.correctCount}
              </div>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5">
              <div className="text-xs font-medium text-rose-800">Jawaban Salah</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-rose-700">
                {result.wrongCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-xs font-medium text-slate-600">Tidak Dijawab</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-slate-800">
                {result.unansweredCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-xs font-medium text-slate-600">Keberhasilan</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-slate-900">
                {result.successPercentage}%
              </div>
            </div>
          </div>
        </section>

        {/* Topic Mastery & Study Recommendations */}
        <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <h2 className="text-base font-bold text-slate-900">
              Analisis Penguasaan per Kelompok Materi
            </h2>
            <div className="mt-4 space-y-4">
              {result.topicMastery.map((item) => (
                <div key={item.topic} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-800">{item.topic}</span>
                    <span className="font-mono-tabular text-xs font-bold text-slate-700">
                      {item.correct}/{item.total} Benar ({item.percentage}%) ·{' '}
                      <span className={item.needsReview ? 'text-amber-700' : 'text-teal-700'}>
                        {item.needsReview ? 'Perlu Penguatan' : 'Baik'}
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        item.needsReview ? 'bg-amber-500' : 'bg-teal-600'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">
              Rekomendasi Belajar
            </h2>
            {result.recommendedTopics.length > 0 ? (
              <div className="mt-3 space-y-2.5 text-sm text-slate-700">
                <p>
                  Fokuskan pengulangan materi serta buka pembahasan lengkap untuk kelompok materi dengan capaian di bawah 75%:
                </p>
                <ul className="list-disc space-y-1.5 pl-5 font-semibold text-slate-900">
                  {result.recommendedTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-teal-800">
                Luar biasa! Seluruh kelompok materi telah mencapai tingkat penguasaan minimal 75%. Pertahankan ketelitian perhitungan dan penalaran ilmiah Anda.
              </p>
            )}
          </div>
        </section>

        {/* Inline Review List with Top-Placed Explanation Toggles */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">
              Daftar Tinjauan Soal & Pembahasan ({filteredQuestions.length})
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1">
              {(
                [
                  ['all', 'Semua'],
                  ['correct', 'Benar'],
                  ['wrong', 'Salah'],
                  ['unanswered', 'Kosong'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    filter === key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {filteredQuestions.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctAnswer;
              const isOpen = Boolean(expandedIds[q.id]);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  {/* Top Control Strip inside each review card */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-teal-700" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600" />
                      )}
                      <span className="text-slate-900">Soal {q.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-600">{q.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span className={isCorrect ? 'text-teal-700' : 'text-rose-700'}>
                        {chosen
                          ? `Jawaban Anda: ${chosen} (Kunci: ${q.correctAnswer})`
                          : `Belum dijawab (Kunci: ${q.correctAnswer})`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpanded(q.id)}
                      aria-expanded={isOpen}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                        isOpen
                          ? 'bg-slate-900 text-white'
                          : 'border border-teal-600 bg-teal-50 text-teal-900 hover:bg-teal-100'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{isOpen ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}</span>
                    </button>
                  </div>

                  <p className="mt-3 text-sm font-medium text-slate-800">
                    <MathText text={q.question} />
                  </p>

                  {isOpen && <ExplanationPanel question={q} />}
                </div>
              );
            })}
          </div>
        </section>

        {/* Ad-safe empty bottom clearance */}
        <div className="h-40 sm:h-52" aria-hidden="true" />
      </main>
    </div>
  );
};
