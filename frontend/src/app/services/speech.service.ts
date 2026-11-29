import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SpeechService {
  readonly muted = signal(false);
  private audioCtx: AudioContext | null = null;

  toggleMute(): void {
    this.muted.update((m) => !m);
    if (this.muted() && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  speak(text: string, langHint: 'en' | 'hi' = 'en'): void {
    if (this.muted() || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const containsHindi = /[\u0900-\u097F]/.test(text);
      utter.lang = langHint === 'hi' || containsHindi ? 'hi-IN' : 'en-IN';
      utter.pitch = 1.18;
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech errors on restricted browsers
    }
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
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
