import { Injectable, signal } from '@angular/core';
import confetti from 'canvas-confetti';

export type MascotMood = 'happy' | 'super-smile' | 'excited' | 'wink' | 'thinking';

@Injectable({ providedIn: 'root' })
export class CelebrationService {
  readonly mood = signal<MascotMood>('happy');
  readonly bubbleText = signal('Hi friend! Tap anything to play & learn!');

  private timer: ReturnType<typeof setTimeout> | null = null;

  cheer(message: string, mood: MascotMood = 'super-smile', withConfetti = true): void {
    this.mood.set(mood);
    this.bubbleText.set(message);

    if (withConfetti && typeof window !== 'undefined') {
      confetti({
        particleCount: 55,
        spread: 70,
        origin: { y: 0.72 },
        colors: ['#FF5E7E', '#FFD166', '#06D6A0', '#4CC9F0', '#9B5DE5'],
      });
    }

    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.mood.set('happy');
    }, 3200);
  }

  say(message: string, mood: MascotMood = 'happy'): void {
    this.mood.set(mood);
    this.bubbleText.set(message);
  }
}
