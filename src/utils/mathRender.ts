import katex from 'katex';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely converts prose containing $$...$$ display math, \[...\] display math,
 * or $...$ inline math into rendered KaTeX HTML without leaking raw LaTeX.
 */
export function renderRichMathHtml(input: string): string {
  if (!input) return '';

  // Tokenize display math ($$...$$ or \[...\]) and inline math ($...$)
  const pattern = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let result = '';
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      const plain = escapeHtml(input.slice(lastIndex, match.index));
      result += plain.replace(/\n/g, '<br />');
    }

    const token = match[0];
    let tex = '';
    let displayMode = false;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      tex = token.slice(2, -2).trim();
      displayMode = true;
    } else if (token.startsWith('\\[') && token.endsWith('\\]')) {
      tex = token.slice(2, -2).trim();
      displayMode = true;
    } else if (token.startsWith('$') && token.endsWith('$')) {
      tex = token.slice(1, -1).trim();
      displayMode = false;
    }

    try {
      result += katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      result += `<code>${escapeHtml(tex)}</code>`;
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    result += escapeHtml(input.slice(lastIndex)).replace(/\n/g, '<br />');
  }

  return result;
}

export function renderDisplayFormulaHtml(tex: string): string {
  const cleaned = tex
    .replace(/^\$\$/, '')
    .replace(/\$\$$/, '')
    .replace(/^\\\[/, '')
    .replace(/\\\]$/, '')
    .trim();

  try {
    return katex.renderToString(cleaned, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return `<code>${escapeHtml(cleaned)}</code>`;
  }
}
