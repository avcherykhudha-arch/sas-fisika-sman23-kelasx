import React from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface TopConfirmationModalProps {
  isOpen: boolean;
  variant: 'submit' | 'reset';
  answeredCount?: number;
  unansweredCount?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopConfirmationModal: React.FC<TopConfirmationModalProps> = ({
  isOpen,
  variant,
  answeredCount = 0,
  unansweredCount = 0,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const isSubmit = variant === 'submit';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-4 backdrop-blur-[2px] sm:pt-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isSubmit ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-700'
              }`}
            >
              {isSubmit ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <AlertTriangle className="h-5 w-5" />
              )}
            </div>
            <div>
              <h2 id="top-modal-title" className="text-base font-bold text-slate-900 sm:text-lg">
                {isSubmit ? 'Konfirmasi Kumpulkan Jawaban' : 'Konfirmasi Reset Progress'}
              </h2>
              <p className="text-xs text-slate-500">
                {isSubmit
                  ? 'Pastikan seluruh jawaban telah diperiksa sebelum penilaian akhir.'
                  : 'Semua jawaban dan progres latihan tersimpan akan dihapus permanen.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {isSubmit ? (
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
            <div>
              <div className="text-xs text-slate-500">Sudah Dijawab</div>
              <div className="mt-0.5 text-lg font-bold text-teal-700 tabular-nums">
                {answeredCount} Soal
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Belum Dijawab</div>
              <div className="mt-0.5 text-lg font-bold text-slate-800 tabular-nums">
                {unansweredCount} Soal
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-sm text-amber-900">
            Jika Anda memilih reset, Anda akan memulai kembali latihan 50 soal dari awal pada perangkat ini.
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            BATAL
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] rounded-xl px-5 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap ${
              isSubmit
                ? 'bg-teal-700 hover:bg-teal-800'
                : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            {isSubmit ? 'YA, KUMPULKAN' : 'YA, RESET PROGRESS'}
          </button>
        </div>
      </div>
    </div>
  );
};
