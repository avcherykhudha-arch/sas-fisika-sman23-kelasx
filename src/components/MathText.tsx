import React from 'react';
import { renderDisplayFormulaHtml, renderRichMathHtml } from '../utils/mathRender';

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const html = React.useMemo(() => renderRichMathHtml(text), [text]);
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface MathFormulaBlockProps {
  formula: string;
  className?: string;
}

export const MathFormulaBlock: React.FC<MathFormulaBlockProps> = ({
  formula,
  className = '',
}) => {
  const html = React.useMemo(() => renderDisplayFormulaHtml(formula), [formula]);
  return (
    <div
      className={`overflow-x-auto text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
