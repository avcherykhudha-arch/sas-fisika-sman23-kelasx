import React, { useState } from 'react';
import { ClassOption, SavedProgress, StudentIdentity } from '../types/physics';
import { ArrowRight, Atom, RotateCcw, UserCheck } from 'lucide-react';

interface LoginViewProps {
  savedProgress: SavedProgress | null;
  onLogin: (student: StudentIdentity) => void;
  onResumeProgress: () => void;
  onRequestReset: () => void;
}

const CLASSES: ClassOption[] = ['X-6', 'X-7', 'X-8', 'X-9', 'X-10'];

export const LoginView: React.FC<LoginViewProps> = ({
  savedProgress,
  onLogin,
  onResumeProgress,
  onRequestReset,
}) => {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState<ClassOption | ''>('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = fullName.trim();
    if (!trimmed) {
      setErrorMsg('Nama lengkap siswa wajib diisi terlebih dahulu.');
      return;
    }
    if (!className) {
      setErrorMsg('Silakan pilih kelas Anda (X-6 sampai X-10).');
      return;
    }
    setErrorMsg('');
    onLogin({ fullName: trimmed, className });
  };

  const answeredCount = savedProgress ? Object.keys(savedProgress.answers).length : 0;

  return (
    <div className="min-h-screen bg-slate-50 px-4 pt-6 pb-48 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-3xl">
        {/* Clean Brand Header */}
        <div className="mb-6 flex flex-col gap-2 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-2.5 text-teal-700">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Atom className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-teal-800">
              SMA Negeri 23 Batam · Tahun Ajaran 2026–2027
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            PHYSICS SAS X — SMAN 23 BATAM
          </h1>
          <p className="text-sm font-medium text-slate-600">
            Latihan Sumatif Akhir Semester Ganjil Fisika ·{' '}
            <span className="italic text-teal-800">
              "Think Scientifically, Calculate Precisely, Understand Physics Deeply."
            </span>
          </p>
        </div>

        {/* Saved Progress Resume Banner (if previous session exists) */}
        {savedProgress && (
          <div className="mb-6 rounded-2xl border border-teal-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-700 uppercase">
                  <UserCheck className="h-4 w-4" />
                  <span>Progres Tersimpan Ditemukan</span>
                </div>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {savedProgress.student.fullName} · Kelas {savedProgress.student.className}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600 tabular-nums">
                  {savedProgress.isSubmitted
                    ? `Latihan telah dikumpulkan (Nilai: ${savedProgress.score ?? 0} / 100)`
                    : `${answeredCount} dari 50 soal sudah dijawab · Soal terakhir #${savedProgress.currentQuestionIndex + 1}`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onResumeProgress}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
                >
                  <span>LANJUTKAN PROGRES</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>RESET PROGRESS</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {savedProgress ? 'Atau Masuk sebagai Siswa Baru' : 'Identitas Siswa'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Masukkan nama lengkap dan pilih kelas Anda untuk memulai latihan 50 soal SAS Fisika.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
            <div>
              <label
                htmlFor="student-fullname"
                className="block text-sm font-semibold text-slate-800"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="student-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Muhammad Rizky Pratama"
                className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="student-class"
                className="block text-sm font-semibold text-slate-800"
              >
                Kelas
              </label>
              <select
                id="student-class"
                value={className}
                onChange={(e) => setClassName(e.target.value as ClassOption)}
                className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
              >
                <option value="">-- Pilih Kelas --</option>
                {CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-800"
              >
                {errorMsg}
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 sm:w-auto"
              >
                <span>MASUK KE DASHBOARD</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Clean empty ad-safe bottom area */}
        <div className="h-32 sm:h-44" aria-hidden="true" />
      </div>
    </div>
  );
};
