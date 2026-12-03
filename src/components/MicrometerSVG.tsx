import React from 'react';
import { computeMicrometerGeometry } from '../utils/instruments';

interface MicrometerSVGProps {
  readingMm: number;
  label?: string;
  compact?: boolean;
  numberedParts?: boolean;
}

export const MicrometerSVG: React.FC<MicrometerSVGProps> = ({
  readingMm,
  label,
  compact = false,
  numberedParts = false,
}) => {
  const geo = computeMicrometerGeometry(readingMm);
  const svgWidth = 580;
  const svgHeight = compact ? 156 : numberedParts ? 290 : 250;

  // Magnified sleeve & thimble coordinates
  const sleeveStartX = 86;
  const pxPerMm = 28;
  const datumY = 90;
  const thimbleEdgeX = sleeveStartX + geo.thimbleEdgePositionMm * pxPerMm;
  const maxSleeveTick = Math.max(8, Math.ceil(geo.thimbleEdgePositionMm) + 1);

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
          aria-label={label ? `Ilustrasi Mikrometer Sekrup ${label}` : 'Ilustrasi Mikrometer Sekrup'}
        >
          <defs>
            <linearGradient id="microFrame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="chromeBarrel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="45%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>

          {!compact && (
            <g transform={numberedParts ? 'translate(0, 8)' : 'translate(0, 2)'}>
              <rect x="20" y="8" width="540" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0" />

              {/* C-Frame */}
              <path
                d="M 88 26 L 88 46 Q 88 84 146 84 Q 204 84 204 48 L 222 48 L 222 30 L 186 30 L 186 48 Q 186 68 146 68 Q 106 68 106 46 L 106 26 Z"
                fill="url(#microFrame)"
              />
              {/* Anvil */}
              <rect x="106" y="28" width="14" height="12" fill="#94a3b8" stroke="#475569" />
              {/* Specimen */}
              <circle cx="132" cy="34" r="10" fill="#0d9488" stroke="#115e59" strokeWidth="1.2" />
              {/* Spindle */}
              <rect x="142" y="29" width="44" height="10" fill="#cbd5e1" stroke="#475569" />
              {/* Lock nut */}
              <rect x="192" y="24" width="10" height="20" rx="2" fill="#0f766e" />
              {/* Sleeve */}
              <rect x="222" y="26" width="110" height="26" fill="url(#chromeBarrel)" stroke="#64748b" />
              <line x1="222" y1="39" x2="310" y2="39" stroke="#334155" strokeWidth="1" />
              {/* Thimble */}
              <polygon
                points="310,20 330,24 330,54 310,58"
                fill="#e2e8f0"
                stroke="#475569"
              />
              <rect x="330" y="20" width="96" height="38" rx="3" fill="url(#chromeBarrel)" stroke="#475569" />
              {/* Ratchet stop */}
              <rect x="426" y="27" width="38" height="24" rx="4" fill="#64748b" stroke="#334155" />

              {/* Numbered Callout Markers for Part Identification (No Answer Text) */}
              {numberedParts && (
                <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="11">
                  {/* 1: Anvil */}
                  <line x1="112" y1="28" x2="72" y2="18" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="62" cy="18" r="10" fill="#0f766e" />
                  <text x="62" y="22" textAnchor="middle" fill="#ffffff">1</text>

                  {/* 2: Spindle */}
                  <line x1="164" y1="29" x2="164" y2="16" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="164" cy="14" r="10" fill="#0f766e" />
                  <text x="164" y="18" textAnchor="middle" fill="#ffffff">2</text>

                  {/* 3: Lock */}
                  <line x1="197" y1="44" x2="215" y2="70" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="222" cy="74" r="10" fill="#0f766e" />
                  <text x="222" y="78" textAnchor="middle" fill="#ffffff">3</text>

                  {/* 4: Sleeve */}
                  <line x1="268" y1="26" x2="268" y2="15" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="268" cy="14" r="10" fill="#0f766e" />
                  <text x="268" y="18" textAnchor="middle" fill="#ffffff">4</text>

                  {/* 5: Thimble */}
                  <line x1="378" y1="58" x2="378" y2="74" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="378" cy="76" r="10" fill="#0f766e" />
                  <text x="378" y="80" textAnchor="middle" fill="#ffffff">5</text>

                  {/* 6: Ratchet stop */}
                  <line x1="464" y1="39" x2="496" y2="39" stroke="#0f766e" strokeWidth="1.2" />
                  <circle cx="508" cy="39" r="10" fill="#0f766e" />
                  <text x="508" y="43" textAnchor="middle" fill="#ffffff">6</text>
                </g>
              )}
            </g>
          )}

          {/* Precision Magnified Reading Window */}
          <g transform={compact ? 'translate(0, -14)' : numberedParts ? 'translate(0, 122)' : 'translate(0, 90)'}>
            <rect
              x="20"
              y="22"
              width="540"
              height="128"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            <text
              x="36"
              y="40"
              fontFamily="DM Sans, sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#475569"
            >
              Skala Utama (mm)
            </text>
            <text
              x="442"
              y="40"
              fontFamily="DM Sans, sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#0f766e"
            >
              Skala Putar (0,01 mm)
            </text>

            {/* Sleeve Barrel */}
            <rect
              x="56"
              y="54"
              width={Math.max(240, thimbleEdgeX - 56 + 4)}
              height="72"
              rx="3"
              fill="url(#chromeBarrel)"
              stroke="#64748b"
              strokeWidth="1.1"
            />
            {/* Horizontal Datum Line */}
            <line
              x1="64"
              y1={datumY}
              x2={thimbleEdgeX}
              y2={datumY}
              stroke="#0f172a"
              strokeWidth="1.6"
            />

            {/* Sleeve 1.0 mm (Top) and 0.5 mm (Bottom) Ticks */}
            {Array.from({ length: maxSleeveTick + 1 }, (_, mm) => {
              const xTop = sleeveStartX + mm * pxPerMm;
              const xHalf = xTop + 0.5 * pxPerMm;
              return (
                <g key={mm}>
                  {xTop <= thimbleEdgeX - 1 && (
                    <>
                      <line
                        x1={xTop}
                        y1={datumY - 18}
                        x2={xTop}
                        y2={datumY}
                        stroke="#0f172a"
                        strokeWidth={mm % 5 === 0 ? 1.7 : 1.2}
                      />
                      <text
                        x={xTop}
                        y={datumY - 22}
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fontWeight="700"
                        fill="#0f172a"
                      >
                        {mm}
                      </text>
                    </>
                  )}
                  {xHalf <= thimbleEdgeX - 1 && (
                    <line
                      x1={xHalf}
                      y1={datumY}
                      x2={xHalf}
                      y2={datumY + 15}
                      stroke="#0f766e"
                      strokeWidth="1.3"
                    />
                  )}
                </g>
              );
            })}

            {/* Bevelled Edge & Rotating Thimble */}
            <polygon
              points={`${thimbleEdgeX},48 ${thimbleEdgeX + 26},42 ${thimbleEdgeX + 26},138 ${thimbleEdgeX},132`}
              fill="#f1f5f9"
              stroke="#334155"
              strokeWidth="1.3"
            />
            <rect
              x={thimbleEdgeX + 26}
              y="42"
              width={Math.max(120, 534 - (thimbleEdgeX + 26))}
              height="96"
              rx="4"
              fill="url(#chromeBarrel)"
              stroke="#334155"
              strokeWidth="1.3"
            />

            {/* Thimble Scale Marks (numbers increase upwards; offsetFromDatum=0 aligns strictly on datumY) */}
            {geo.visibleThimbleMarks.map(({ division, offsetFromDatum, isMajorLabel }) => {
              const y = datumY - offsetFromDatum * 6.5;
              if (y < 48 || y > 132) return null;
              const isDatumAligned = offsetFromDatum === 0;
              return (
                <g key={`${division}-${offsetFromDatum}`}>
                  <line
                    x1={thimbleEdgeX + 1}
                    y1={y}
                    x2={thimbleEdgeX + (isMajorLabel || isDatumAligned ? 24 : 16)}
                    y2={y}
                    stroke={isDatumAligned ? '#0f766e' : '#0f172a'}
                    strokeWidth={isDatumAligned ? 1.8 : isMajorLabel ? 1.4 : 0.9}
                  />
                  {isMajorLabel && (
                    <text
                      x={thimbleEdgeX + 34}
                      y={y + 4}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {division}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
};
