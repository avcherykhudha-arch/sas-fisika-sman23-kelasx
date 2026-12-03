import React from 'react';
import { computeCaliperGeometry } from '../utils/instruments';

interface VernierCaliperSVGProps {
  readingCm: number;
  label?: string;
  compact?: boolean;
  numberedParts?: boolean;
}

export const VernierCaliperSVG: React.FC<VernierCaliperSVGProps> = ({
  readingCm,
  label,
  compact = false,
  numberedParts = false,
}) => {
  const geo = computeCaliperGeometry(readingCm);

  // Magnified scale geometry: 1 mm = 20 SVG units for razor-sharp visual discrimination
  const pxPerMm = 20;
  const spanMm = geo.windowEndMm - geo.windowStartMm; // 24 mm
  const scaleOriginX = 48;
  const mainAxisY = 82;
  const vernierTopY = 84;
  const svgWidth = 580;
  const svgHeight = compact ? 154 : numberedParts ? 290 : 250;

  const mmToX = (mm: number) => scaleOriginX + (mm - geo.windowStartMm) * pxPerMm;

  const mainTicks: number[] = [];
  for (let m = geo.windowStartMm; m <= geo.windowEndMm; m++) {
    mainTicks.push(m);
  }

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 text-xs font-semibold text-slate-600">
          {label}
        </div>
      )}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="block h-auto w-full select-none"
          role="img"
          aria-label={label ? `Ilustrasi Jangka Sorong ${label}` : 'Ilustrasi Jangka Sorong'}
        >
          <defs>
            <linearGradient id="steelBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="vernierSlide" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="specimenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d9488" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>

          {!compact && (
            <g transform={numberedParts ? 'translate(0, 12)' : 'translate(0, 4)'}>
              {/* Full Instrument Schematic Header */}
              <rect x="20" y="10" width="540" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0" />

              {/* Fixed Main Jaw (Left) + Beam */}
              <path
                d="M 88 22 L 98 22 L 104 38 L 520 38 L 520 56 L 106 56 L 106 84 L 88 68 Z"
                fill="url(#steelBeam)"
                stroke="#475569"
                strokeWidth="1.4"
              />
              {/* Inside fixed jaw */}
              <path
                d="M 94 38 L 94 14 L 104 26 L 104 38 Z"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1.2"
              />

              {/* Depth probe extending right */}
              <rect
                x="505"
                y="45"
                width="36"
                height="4"
                fill="#64748b"
                stroke="#334155"
                strokeWidth="0.8"
              />

              {/* Test object clamped between outside jaws */}
              <rect
                x="107"
                y="62"
                width="64"
                height="16"
                rx="2"
                fill="url(#specimenGrad)"
                stroke="#115e59"
                strokeWidth="1.2"
              />

              {/* Sliding Vernier Carriage */}
              <path
                d="M 172 34 L 252 34 L 252 59 L 188 59 L 188 68 L 172 84 Z"
                fill="url(#vernierSlide)"
                stroke="#0f766e"
                strokeWidth="1.5"
              />
              {/* Sliding inside jaw */}
              <path
                d="M 172 34 L 172 26 L 182 14 L 182 34 Z"
                fill="#cbd5e1"
                stroke="#0f766e"
                strokeWidth="1.2"
              />
              {/* Thumb screw */}
              <rect x="204" y="60" width="12" height="7" rx="2" fill="#94a3b8" stroke="#475569" />

              {/* Mini scale ticks on beam */}
              {Array.from({ length: 36 }, (_, idx) => (
                <line
                  key={idx}
                  x1={115 + idx * 10}
                  y1={idx % 5 === 0 ? 44 : 49}
                  x2={115 + idx * 10}
                  y2={56}
                  stroke="#334155"
                  strokeWidth={idx % 5 === 0 ? 1.1 : 0.7}
                />
              ))}

              {/* Numbered Callout Markers for Part Identification Questions (No Answer Text) */}
              {numberedParts && (
                <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="11">
                  {/* 1: Outside jaws */}
                  <line x1="97" y1="76" x2="62" y2="76" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="52" cy="76" r="10" fill="#0f766e" />
                  <text x="52" y="80" textAnchor="middle" fill="#ffffff">1</text>

                  {/* 2: Inside jaws */}
                  <line x1="98" y1="20" x2="62" y2="20" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="52" cy="20" r="10" fill="#0f766e" />
                  <text x="52" y="24" textAnchor="middle" fill="#ffffff">2</text>

                  {/* 3: Depth probe */}
                  <line x1="538" y1="47" x2="546" y2="24" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="546" cy="18" r="10" fill="#0f766e" />
                  <text x="546" y="22" textAnchor="middle" fill="#ffffff">3</text>

                  {/* 4: Main scale */}
                  <line x1="340" y1="38" x2="340" y2="20" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="340" cy="16" r="10" fill="#0f766e" />
                  <text x="340" y="20" textAnchor="middle" fill="#ffffff">4</text>

                  {/* 5: Vernier scale */}
                  <line x1="215" y1="59" x2="292" y2="76" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="302" cy="76" r="10" fill="#0f766e" />
                  <text x="302" y="80" textAnchor="middle" fill="#ffffff">5</text>
                </g>
              )}
            </g>
          )}

          {/* Precision Magnified Scale Window */}
          <g transform={compact ? 'translate(0, -14)' : numberedParts ? 'translate(0, 128)' : 'translate(0, 92)'}>
            <rect
              x="20"
              y="22"
              width="540"
              height="122"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            <text
              x="34"
              y="40"
              fontFamily="DM Sans, sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#475569"
            >
              Skala Utama (cm)
            </text>

            {/* Main Scale Steel Strip */}
            <rect
              x="32"
              y="46"
              width={spanMm * pxPerMm + 32}
              height="36"
              fill="url(#steelBeam)"
              stroke="#64748b"
              strokeWidth="1"
            />

            {/* Main Scale Ticks */}
            {mainTicks.map((mm) => {
              const x = mmToX(mm);
              const isCm = mm % 10 === 0;
              const isHalfCm = mm % 5 === 0 && !isCm;
              const tickHeight = isCm ? 20 : isHalfCm ? 15 : 10;
              return (
                <g key={mm}>
                  <line
                    x1={x}
                    y1={mainAxisY - tickHeight}
                    x2={x}
                    y2={mainAxisY}
                    stroke="#0f172a"
                    strokeWidth={isCm ? 1.6 : isHalfCm ? 1.2 : 0.9}
                  />
                  {isCm && (
                    <text
                      x={x}
                      y={mainAxisY - 23}
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="12"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {mm / 10}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Sliding Vernier Plate */}
            {(() => {
              const vZeroX = mmToX(geo.vernierZeroPositionMm);
              const plateLeft = vZeroX - 18;
              const plateWidth = 9 * pxPerMm + 36;
              return (
                <g>
                  <rect
                    x={plateLeft}
                    y={vernierTopY}
                    width={plateWidth}
                    height="38"
                    rx="3"
                    fill="url(#vernierSlide)"
                    stroke="#0f766e"
                    strokeWidth="1.3"
                  />
                  {geo.vernierTickPositionsMm.map((posMm, k) => {
                    const vx = mmToX(posMm);
                    const isMajor = k === 0 || k === 5 || k === 10;
                    const tickLen = isMajor ? 17 : 12;
                    return (
                      <g key={k}>
                        <line
                          x1={vx}
                          y1={vernierTopY}
                          x2={vx}
                          y2={vernierTopY + tickLen}
                          stroke="#0f172a"
                          strokeWidth={isMajor ? 1.5 : 1}
                        />
                        {isMajor && (
                          <text
                            x={vx}
                            y={vernierTopY + 30}
                            textAnchor="middle"
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="11"
                            fontWeight="700"
                            fill="#0f172a"
                          >
                            {k}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text
                    x={plateLeft + plateWidth + 10}
                    y={vernierTopY + 23}
                    fontFamily="DM Sans, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    fill="#0f766e"
                  >
                    Nonius (0,01 cm)
                  </text>
                </g>
              );
            })()}
          </g>
        </svg>
      </div>
    </div>
  );
};
