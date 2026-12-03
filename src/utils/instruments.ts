export interface CaliperGeometry {
  readingCm: number;
  readingMm: number;
  mainScaleCm: number;
  mainScaleMm: number;
  vernierIndex: number;
  coincidentMainScaleMm: number;
  coincidentMainScaleCm: number;
  vernierZeroPositionMm: number;
  vernierTickPositionsMm: number[];
  windowStartMm: number;
  windowEndMm: number;
}

export function computeCaliperGeometry(readingCm: number): CaliperGeometry {
  const readingTenthsMm = Math.round(readingCm * 100);
  const exactReadingCm = Number((readingTenthsMm / 100).toFixed(2));
  const exactReadingMm = Number((readingTenthsMm / 10).toFixed(1));
  const mainScaleMm = Math.floor(readingTenthsMm / 10);
  const mainScaleCm = Number((mainScaleMm / 10).toFixed(1));
  const vernierIndex = readingTenthsMm % 10;
  const vernierZeroPositionMm = Number((mainScaleMm + vernierIndex * 0.1).toFixed(1));
  const coincidentMainScaleMm = mainScaleMm + vernierIndex;
  const coincidentMainScaleCm = Number((coincidentMainScaleMm / 10).toFixed(1));

  // Standard 10-division vernier: 9 mm divided into 10 equal parts (0.9 mm per vernier division)
  const vernierTickPositionsMm = Array.from({ length: 11 }, (_, k) =>
    Number((vernierZeroPositionMm + k * 0.9).toFixed(2))
  );

  const windowStartMm = Math.max(0, Math.floor((mainScaleMm - 4) / 5) * 5);
  const windowEndMm = windowStartMm + 24;

  return {
    readingCm: exactReadingCm,
    readingMm: exactReadingMm,
    mainScaleCm,
    mainScaleMm,
    vernierIndex,
    coincidentMainScaleMm,
    coincidentMainScaleCm,
    vernierZeroPositionMm,
    vernierTickPositionsMm,
    windowStartMm,
    windowEndMm,
  };
}

export interface MicrometerGeometry {
  readingMm: number;
  sleeveVisibleMm: number;
  hasHalfMmMark: boolean;
  thimbleDivision: number;
  thimbleEdgePositionMm: number;
  sleeveMaxTickMm: number;
  visibleThimbleMarks: Array<{
    division: number;
    offsetFromDatum: number;
    isMajorLabel: boolean;
  }>;
}

export function computeMicrometerGeometry(readingMm: number): MicrometerGeometry {
  const readingHundredths = Math.round(readingMm * 100);
  const exactReadingMm = Number((readingHundredths / 100).toFixed(2));
  const halfMmCount = Math.floor(readingHundredths / 50);
  const sleeveVisibleMm = Number((halfMmCount * 0.5).toFixed(1));
  const hasHalfMmMark = halfMmCount % 2 === 1;
  const thimbleDivision = readingHundredths % 50;
  const sleeveMaxTickMm = Math.max(5, Math.ceil(exactReadingMm + 2));

  // Show 13 ticks centered around the datum line (-6 to +6 divisions)
  const visibleThimbleMarks: MicrometerGeometry['visibleThimbleMarks'] = [];
  for (let offset = -6; offset <= 6; offset++) {
    const division = (thimbleDivision + offset + 50) % 50;
    visibleThimbleMarks.push({
      division,
      offsetFromDatum: offset,
      isMajorLabel: division % 5 === 0,
    });
  }

  return {
    readingMm: exactReadingMm,
    sleeveVisibleMm,
    hasHalfMmMark,
    thimbleDivision,
    thimbleEdgePositionMm: exactReadingMm,
    sleeveMaxTickMm,
    visibleThimbleMarks,
  };
}
