import React from 'react';
import { OptionKey, PhysicsQuestion, StudentIdentity, TopicGroup } from '../types/physics';
import { TOPIC_ORDER } from '../utils/assessment';
import {
  Award,
  BookOpen,
  LogOut,
  Play,
  RotateCcw,
} from 'lucide-react';

interface DashboardViewProps {
  student: StudentIdentity;
  questions: PhysicsQuestion[];
  answers: Record<number, OptionKey>;
  currentQuestionIndex: number;
  isSubmitted: boolean;
  score?: number;
  onStartOrContinue: (questionIndex?: number) => void;
  onViewResults: () => void;
  onRequestReset: () => void;
  onSwitchStudent: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  student,
  questions,
  answers,
  currentQuestionIndex,
  isSubmitted,
  score,
  onStartOrContinue,
  onViewResults,
  onRequestReset,
  onSwitchStudent,
}) => {
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = totalQuestions - answeredCount;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const topicGroups = TOPIC_ORDER.map((topic: TopicGroup) => {
    const items = questions.filter((q) => q.topic === topic);
    const done = items.filter((q) => Boolean(answers[q.id])).length;
    const firstIndex = questions.findIndex((q) => q.topic === topic);
    return {
      topic,
      total: items.length,
      answered: done,
      firstIndex: firstIndex >= 0 ? firstIndex : 0,
    };
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-44">
      {/* Top Sticky Compact Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="truncate font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            PHYSICS SAS X
          </div>
          <div className="hidden text-xs font-medium text-slate-500 sm:block">
            {student.fullName} · Kelas {student.className}
          </div>
          <button
            type="button"
            onClick={onSwitchStudent}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Ganti Siswa</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-7">
        {/* TOP ACTION BAR (All primary actions located at the top) */}
        <section
          aria-label="Kontrol Utama Dashboard"
          className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onStartOrContinue(currentQuestionIndex)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
            >
              <Play className="h-4 w-4" />
              <span>
                {isSubmitted
                  ? 'TINJAU LATIHAN'
                  : answeredCount > 0
                  ? 'LANJUTKAN LATIHAN'
                  : 'MULAI LATIHAN'}
              </span>
            </button>

            {isSubmitted && (
              <button
                type="button"
                onClick={onViewResults}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100 whitespace-nowrap"
              >
                <Award className="h-4 w-4" />
                <span>LIHAT HASIL ({score ?? 0})</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>RESET PROGRESS</span>
          </button>
        </section>

        {/* Identity & Summary Card */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-teal-700 uppercase">
                SMA Negeri 23 Batam · Fisika Kelas X Fase E · Tahun Ajaran 2026–2027
              </p>
              <h1 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {student.fullName} — Kelas {student.className}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Latihan Sumatif Akhir Semester Ganjil · 50 Soal Pilihan Ganda (25 Indikator Kisi-Kisi)
              </p>
            </div>
            <div className="text-left md:text-right">
              <span className="text-xs font-medium text-slate-500">Progres Pengerjaan</span>
              <div className="font-mono-tabular text-2xl font-extrabold text-teal-700">
                {progressPercent}%
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* 3 Quantitative Metrics */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-500">Total Soal</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-slate-900">
                {totalQuestions}
              </div>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
              <div className="text-xs font-medium text-teal-800">Sudah Dijawab</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-teal-700">
                {answeredCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-500">Belum Dijawab</div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-slate-900">
                {unansweredCount}
              </div>
            </div>
          </div>
        </section>

        {/* 4 Topic Groups */}
        <section className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Kelompok Materi Ujian</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {topicGroups.map((item, idx) => (
              <button
                key={item.topic}
                type="button"
                onClick={() => onStartOrContinue(item.firstIndex)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:border-teal-400 hover:bg-teal-50/30"
              >
                <div>
                  <div className="text-xs font-semibold text-teal-700">
                    Kelompok 0{idx + 1}
                  </div>
                  <div className="mt-1 text-base font-bold text-slate-900">{item.topic}</div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
                  <span>{item.total} Soal</span>
                  <span className="font-semibold text-teal-700">
                    {item.answered}/{item.total} Terjawab
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Navigator Grid 1-50 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <h2 className="text-base font-bold text-slate-900">
              Navigasi Nomor Soal (1–50)
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3.5 w-3.5 rounded border border-slate-300 bg-white" />
                Belum dijawab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3.5 w-3.5 rounded border border-teal-600 bg-teal-600" />
                Sudah dijawab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3.5 w-3.5 rounded border-2 border-slate-900 bg-amber-100" />
                Sedang dibuka
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentQuestionIndex;
              const isAnswered = Boolean(answers[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onStartOrContinue(idx)}
                  aria-label={`Buka Soal ${q.id} (${
                    isCurrent ? 'sedang dibuka' : isAnswered ? 'sudah dijawab' : 'belum dijawab'
                  })`}
                  className={`min-h-[44px] rounded-xl font-mono-tabular text-sm font-bold transition-colors ${
                    isCurrent
                      ? 'border-2 border-slate-900 bg-amber-100 text-slate-900'
                      : isAnswered
                      ? 'border border-teal-600 bg-teal-600 text-white hover:bg-teal-700'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 hover:bg-white'
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </section>

        {/* Ad-safe clean bottom space */}
        <div className="h-36 sm:h-48" aria-hidden="true" />
      </main>
    </div>
  );
};
