import { Injectable, signal } from '@angular/core';

export type VoiceGenderMode = 'female' | 'male' | 'both';

const FEMALE_HINTS = [
  'female',
  'neerja',
  'heera',
  'swara',
  'kalpana',
  'lekha',
  'veena',
  'aditi',
  'kanya',
  'ananya',
  'priya',
  'shruti',
  'aarti',
  'divya',
  'tara',
  'woman',
  'girl',
];

const MALE_HINTS = [
  'male',
  'prabhat',
  'ravi',
  'madhur',
  'hemant',
  'rishi',
  'arjun',
  'kabir',
  'vikram',
  'neel',
  'rohan',
  'man',
  'boy',
];

@Injectable({ providedIn: 'root' })
export class SpeechService {
  readonly muted = signal(false);
  readonly voiceMode = signal<VoiceGenderMode>(this.restoreVoiceMode());

  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private alternateToggle = false;

  constructor() {
    this.loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  private restoreVoiceMode(): VoiceGenderMode {
    try {
      const saved = localStorage.getItem('kidhardik_voice_mode');
      if (saved === 'female' || saved === 'male' || saved === 'both') return saved;
    } catch {
      // ignore
    }
    return 'both';
  }

  private loadVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      this.voices = list;
    }
  }

  setVoiceMode(mode: VoiceGenderMode, preview = true): void {
    this.voiceMode.set(mode);
    try {
      localStorage.setItem('kidhardik_voice_mode', mode);
    } catch {
      // ignore
    }
    if (preview) {
      if (mode === 'female') {
        this.speakWithGender('Namaste! Indian female voice is ready for learning!', 'en', 'female');
      } else if (mode === 'male') {
        this.speakWithGender('Namaste! Indian male voice is ready for learning!', 'en', 'male');
      } else {
        this.speakWithGender('Namaste! Both Indian female and male voices are ready!', 'en', 'female');
      }
    }
  }

  cycleVoiceMode(): void {
    const order: VoiceGenderMode[] = ['both', 'female', 'male'];
    const idx = order.indexOf(this.voiceMode());
    const next = order[(idx + 1) % order.length];
    this.setVoiceMode(next, true);
  }

  voiceModeLabel(): string {
    switch (this.voiceMode()) {
      case 'female':
        return '👩 Indian Female';
      case 'male':
        return '👨 Indian Male';
      default:
        return '👩👨 Indian Both';
    }
  }

  toggleMute(): void {
    this.muted.update((m) => !m);
    if (this.muted() && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  speak(text: string, langHint: 'en' | 'hi' = 'en'): void {
    let gender: 'female' | 'male';
    const mode = this.voiceMode();
    if (mode === 'both') {
      this.alternateToggle = !this.alternateToggle;
      gender = this.alternateToggle ? 'female' : 'male';
    } else {
      gender = mode;
    }
    this.speakWithGender(text, langHint, gender);
  }

  private speakWithGender(text: string, langHint: 'en' | 'hi', gender: 'female' | 'male'): void {
    if (this.muted() || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    this.loadVoices();

    const cleanText = text
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanText) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleanText);
      const containsHindi = /[\u0900-\u097F]/.test(cleanText);
      const targetLang = langHint === 'hi' || containsHindi ? 'hi-IN' : 'en-IN';
      utter.lang = targetLang;

      const picked = this.pickIndianVoice(targetLang, gender);
      if (picked.voice) {
        utter.voice = picked.voice;
        utter.lang = picked.voice.lang || targetLang;
      }

      if (gender === 'male') {
        utter.pitch = picked.matchedGender ? 0.94 : 0.76;
      } else {
        utter.pitch = picked.matchedGender ? 1.12 : 1.18;
      }
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech errors on restricted browsers
    }
  }

  private pickIndianVoice(
    targetLang: 'en-IN' | 'hi-IN',
    gender: 'female' | 'male',
  ): { voice: SpeechSynthesisVoice | null; matchedGender: boolean } {
    if (this.voices.length === 0) return { voice: null, matchedGender: false };

    const isIndian = (v: SpeechSynthesisVoice): boolean => {
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      const name = (v.name || '').toLowerCase();
      return (
        lang === 'en-in' ||
        lang === 'hi-in' ||
        lang.endsWith('-in') ||
        name.includes('india') ||
        name.includes('hindi') ||
        [...FEMALE_HINTS, ...MALE_HINTS].some((h) => name.includes(h))
      );
    };

    const indianPool = this.voices.filter(isIndian);
    const pool = indianPool.length > 0 ? indianPool : this.voices;

    const hints = gender === 'male' ? MALE_HINTS : FEMALE_HINTS;
    const otherHints = gender === 'male' ? FEMALE_HINTS : MALE_HINTS;

    let best: SpeechSynthesisVoice | null = null;
    let bestScore = -999;
    let bestMatchedGender = false;

    for (const v of pool) {
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      const name = (v.name || '').toLowerCase();
      let score = 0;

      if (lang === targetLang.toLowerCase()) score += 40;
      else if (lang === 'en-in' || lang === 'hi-in') score += 25;
      else if (lang.endsWith('-in')) score += 18;

      if (name.includes('india') || name.includes('hindi')) score += 10;

      const matchesTargetGender = hints.some((h) => name.includes(h));
      const matchesOtherGender = otherHints.some((h) => name.includes(h));

      if (matchesTargetGender) score += 50;
      if (matchesOtherGender) score -= 40;

      if (score > bestScore) {
        bestScore = score;
        best = v;
        bestMatchedGender = matchesTargetGender;
      }
    }

    return { voice: best, matchedGender: bestMatchedGender };
  }

  playPop(): void {
    this.playTone(580, 0.08, 'sine', 0.14);
  }

  playColorFill(): void {
    this.playNotes([523.25, 659.25, 783.99], 0.07);
  }

  playSmileWin(): void {
    this.playNotes([523.25, 659.25, 783.99, 1046.5], 0.1);
  }

  playOops(): void {
    this.playTone(260, 0.18, 'triangle', 0.12);
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted() || typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType, gainVal: number): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  private playNotes(freqs: number[], step: number): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * step;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, start);
      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.16);
    });
  }
}
