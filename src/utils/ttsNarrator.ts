/**
 * Converts LaTeX formulas and physics notation into natural spoken Indonesian
 * for MR JO — Physics Learning Guide.
 */
export function formatFormulaForSpeech(text: string): string {
  let spoken = text;

  // Strip delimiters
  spoken = spoken.replace(/\$\$/g, ' ').replace(/\\\[|\\\]/g, ' ').replace(/\$/g, ' ');

  // Common LaTeX constructs
  spoken = spoken.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1 dibagi $2');
  spoken = spoken.replace(/\\sqrt\{([^{}]+)\}/g, 'akar kuadrat dari $1');
  spoken = spoken.replace(/\\times/g, ' dikali ');
  spoken = spoken.replace(/\\cdot/g, ' dikali ');
  spoken = spoken.replace(/\\div/g, ' dibagi ');
  spoken = spoken.replace(/\\approx/g, ' kira-kira sama dengan ');
  spoken = spoken.replace(/\\neq/g, ' tidak sama dengan ');
  spoken = spoken.replace(/\\leq/g, ' kurang dari atau sama dengan ');
  spoken = spoken.replace(/\\geq/g, ' lebih dari atau sama dengan ');
  spoken = spoken.replace(/\\pm/g, ' plus minus ');
  spoken = spoken.replace(/\\Delta/g, ' delta ');
  spoken = spoken.replace(/\\rho/g, ' massa jenis ');
  spoken = spoken.replace(/\\eta/g, ' efisiensi ');
  spoken = spoken.replace(/\\pi/g, ' pi ');
  spoken = spoken.replace(/\\text\{([^{}]+)\}/g, '$1');

  // Exponents like ^2, ^3, ^{-1}, ^{-2}, ^{-3}
  spoken = spoken.replace(/\^\{-1\}/g, ' pangkat minus satu');
  spoken = spoken.replace(/\^\{-2\}/g, ' pangkat minus dua');
  spoken = spoken.replace(/\^\{-3\}/g, ' pangkat minus tiga');
  spoken = spoken.replace(/\^\{2\}|\^2/g, ' kuadrat');
  spoken = spoken.replace(/\^\{3\}|\^3/g, ' pangkat tiga');
  spoken = spoken.replace(/\^\{([^{}]+)\}/g, ' pangkat $1');

  // Dimension brackets
  spoken = spoken.replace(/\[M\]/g, 'dimensi massa M');
  spoken = spoken.replace(/\[L\]/g, 'dimensi panjang L');
  spoken = spoken.replace(/\[T\]/g, 'dimensi waktu T');
  spoken = spoken.replace(/\[I\]/g, 'dimensi kuat arus I');
  spoken = spoken.replace(/\[\\theta\]/g, 'dimensi suhu teta');

  // Operators and units
  spoken = spoken.replace(/=/g, ' sama dengan ');
  spoken = spoken.replace(/%/g, ' persen');
  spoken = spoken.replace(/\bm\/s\b/g, 'meter per sekon');
  spoken = spoken.replace(/\bkm\/jam\b/g, 'kilometer per jam');
  spoken = spoken.replace(/\bkg\/m\^?3\b/g, 'kilogram per meter kubik');
  spoken = spoken.replace(/\bkWh\b/g, 'kilowatt jam');
  spoken = spoken.replace(/\bMW\b/g, 'megawatt');
  spoken = spoken.replace(/\bkW\b/g, 'kilowatt');
  spoken = spoken.replace(/\bCO2\b/g, 'karbon dioksida');

  // Clean leftover braces and backslashes
  spoken = spoken.replace(/\\[a-zA-Z]+/g, ' ');
  spoken = spoken.replace(/[{}]/g, '');
  spoken = spoken.replace(/\s+/g, ' ').trim();

  return spoken;
}

export type NarratorPlaybackState = 'idle' | 'playing' | 'paused';

export interface NarratorStatus {
  state: NarratorPlaybackState;
  mode: 'question' | 'explanation' | null;
  questionId: number | null;
  voiceLabel: string;
  supported: boolean;
}

class MrJoNarratorController {
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private status: NarratorStatus = {
    state: 'idle',
    mode: null,
    questionId: null,
    voiceLabel: 'MR JO (Bahasa Indonesia)',
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  };
  private rate = 0.96;
  private listeners = new Set<(status: NarratorStatus) => void>();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.pickBestVoice();
      });
    }
  }

  public subscribe(listener: (status: NarratorStatus) => void): () => void {
    this.listeners.add(listener);
    listener({ ...this.status });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const snapshot = { ...this.status };
    this.listeners.forEach((cb) => cb(snapshot));
  }

  public getRate(): number {
    return this.rate;
  }

  public setRate(newRate: number) {
    this.rate = Math.min(1.3, Math.max(0.75, newRate));
  }

  private pickBestVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return null;
    }
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    // Prioritize Indonesian male voice if available
    const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
    const maleHint = (v: SpeechSynthesisVoice) =>
      /male|laki|ardi|andika|damayanti|google bahasa indonesia/i.test(v.name) &&
      !/female|wanita|gadis/i.test(v.name);

    const bestIdMale = idVoices.find(maleHint);
    if (bestIdMale) {
      this.status.voiceLabel = `${bestIdMale.name} (${bestIdMale.lang})`;
      return bestIdMale;
    }
    if (idVoices[0]) {
      this.status.voiceLabel = `${idVoices[0].name} (${idVoices[0].lang})`;
      return idVoices[0];
    }

    // Fallback to clearest male voice available
    const fallbackMale =
      voices.find((v) => /male|david|daniel|alex|george|google uk english male/i.test(v.name)) ||
      voices[0];
    if (fallbackMale) {
      this.status.voiceLabel = `${fallbackMale.name} (${fallbackMale.lang})`;
    }
    return fallbackMale || null;
  }

  public speak(
    rawText: string,
    mode: 'question' | 'explanation',
    questionId: number
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.status = {
        ...this.status,
        supported: false,
        state: 'idle',
      };
      this.notify();
      return;
    }

    this.stop();

    const cleanSpeech = formatFormulaForSpeech(rawText);
    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    const chosenVoice = this.pickBestVoice();

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang.startsWith('id') ? chosenVoice.lang : 'id-ID';
    } else {
      utterance.lang = 'id-ID';
    }

    utterance.rate = this.rate;
    utterance.pitch = 0.94;
    utterance.volume = 1;

    utterance.onstart = () => {
      this.status = {
        ...this.status,
        state: 'playing',
        mode,
        questionId,
      };
      this.notify();
    };

    utterance.onend = () => {
      this.currentUtterance = null;
      this.status = {
        ...this.status,
        state: 'idle',
        mode: null,
        questionId: null,
      };
      this.notify();
    };

    utterance.onerror = () => {
      this.currentUtterance = null;
      this.status = {
        ...this.status,
        state: 'idle',
        mode: null,
        questionId: null,
      };
      this.notify();
    };

    this.currentUtterance = utterance;
    this.status = {
      ...this.status,
      state: 'playing',
      mode,
      questionId,
    };
    this.notify();

    window.speechSynthesis.speak(utterance);
  }

  public pause() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      this.status = { ...this.status, state: 'paused' };
      this.notify();
    }
  }

  public resume() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.status = { ...this.status, state: 'playing' };
      this.notify();
    }
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.currentUtterance = null;
    this.status = {
      ...this.status,
      state: 'idle',
      mode: null,
      questionId: null,
    };
    this.notify();
  }
}

export const mrJoNarrator = new MrJoNarratorController();
