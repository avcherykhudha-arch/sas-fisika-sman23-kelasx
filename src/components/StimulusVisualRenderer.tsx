import React, { useState } from 'react';
import { VisualStimulus } from '../types/physics';
import { VernierCaliperSVG } from './VernierCaliperSVG';
import { MicrometerSVG } from './MicrometerSVG';
import { MathFormulaBlock, MathText } from './MathText';
import { Zap } from 'lucide-react';

interface StimulusVisualRendererProps {
  visual: VisualStimulus;
}

export const StimulusVisualRenderer: React.FC<StimulusVisualRendererProps> = ({ visual }) => {
  const [imgError, setImgError] = useState(false);

  if (visual.kind === 'caliper') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <div className="mb-2 text-sm font-semibold text-slate-800">{visual.title}</div>
        {visual.mode === 'compare' && visual.secondReadingCm !== undefined ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <VernierCaliperSVG
              readingCm={visual.readingCm}
              label={visual.labelA || 'Pengukuran 1'}
              compact
            />
            <VernierCaliperSVG
              readingCm={visual.secondReadingCm}
              label={visual.labelB || 'Pengukuran 2'}
              compact
            />
          </div>
        ) : (
          <VernierCaliperSVG
            readingCm={visual.readingCm}
            numberedParts={visual.numberedParts}
          />
        )}
        <p className="mt-2 text-xs text-slate-500">{visual.caption}</p>
      </div>
    );
  }

  if (visual.kind === 'micrometer') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <div className="mb-2 text-sm font-semibold text-slate-800">{visual.title}</div>
        {visual.mode === 'compare' && visual.secondReadingMm !== undefined ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <MicrometerSVG
              readingMm={visual.readingMm}
              label={visual.labelA || 'Pengukuran Benda A'}
              compact
            />
            <MicrometerSVG
              readingMm={visual.secondReadingMm}
              label={visual.labelB || 'Pengukuran Benda B'}
              compact
            />
          </div>
        ) : (
          <MicrometerSVG
            readingMm={visual.readingMm}
            numberedParts={visual.numberedParts}
          />
        )}
        <p className="mt-2 text-xs text-slate-500">{visual.caption}</p>
      </div>
    );
  }

  if (visual.kind === 'table') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <div className="mb-2.5 text-sm font-semibold text-slate-800">{visual.title}</div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-teal-50/60 text-teal-950">
                {visual.headers.map((header, idx) => (
                  <th key={idx} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    <MathText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/80">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5 text-slate-700 tabular-nums">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visual.caption && <p className="mt-2 text-xs text-slate-500">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'image') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <div className="mb-2 text-sm font-semibold text-slate-800">{visual.title}</div>
        {!imgError ? (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <img
              src={visual.src}
              alt={visual.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-video w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center rounded-lg border border-teal-200 bg-gradient-to-br from-teal-50 to-slate-100 p-6 text-center">
            <Zap className="mb-2 h-8 w-8 text-teal-700" />
            <p className="text-sm font-semibold text-slate-800">{visual.title}</p>
            <p className="mt-1 text-xs text-slate-600">{visual.alt}</p>
          </div>
        )}
        <p className="mt-2 text-xs text-slate-500">{visual.caption}</p>
      </div>
    );
  }

  // Diagram / Chart variant
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
      <div className="mb-2 text-sm font-semibold text-slate-800">{visual.title}</div>

      {visual.formulas && visual.formulas.length > 0 && (
        <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visual.formulas.map((f, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center"
            >
              <MathFormulaBlock formula={f} />
            </div>
          ))}
        </div>
      )}

      {visual.chartData && visual.chartData.length > 0 && (
        <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-3">
          {(() => {
            const maxVal = Math.max(...visual.chartData!.map((d) => d.value), 1);
            return visual.chartData!.map((item, idx) => {
              const pct = Math.max(6, Math.round((item.value / maxVal) * 100));
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className="font-mono-tabular font-semibold text-teal-800">
                      {item.value} {item.unit || ''}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-teal-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            });
          })()}
        </div>
      )}

      {visual.diagramNotes && visual.diagramNotes.length > 0 && (
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visual.diagramNotes.map((note, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
            >
              <MathText text={note} />
            </div>
          ))}
        </div>
      )}

      {visual.caption && <p className="mt-2 text-xs text-slate-500">{visual.caption}</p>}
    </div>
  );
};
