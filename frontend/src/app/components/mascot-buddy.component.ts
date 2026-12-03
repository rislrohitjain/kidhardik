import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';

@Component({
  selector: 'app-mascot-buddy',
  standalone: true,
  template: `
    <div class="buddy-bar">
      <button
        type="button"
        class="buddy-face"
        [class.super]="celebration.mood() === 'super-smile' || celebration.mood() === 'excited'"
        (click)="tickleBuddy()"
        aria-label="Smiling Buddy Friend"
      >
        <svg viewBox="0 0 120 120" class="buddy-svg">
          <defs>
            <radialGradient id="buddyGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#FFF3B0" />
              <stop offset="55%" stop-color="#FFD166" />
              <stop offset="100%" stop-color="#F77F00" />
            </radialGradient>
          </defs>
          <!-- Rays -->
          <g class="rays" fill="#FFB703">
            <circle cx="60" cy="8" r="6" />
            <circle cx="98" cy="22" r="6" />
            <circle cx="112" cy="60" r="6" />
            <circle cx="98" cy="98" r="6" />
            <circle cx="60" cy="112" r="6" />
            <circle cx="22" cy="98" r="6" />
            <circle cx="8" cy="60" r="6" />
            <circle cx="22" cy="22" r="6" />
          </g>
          <!-- 3D Body -->
          <circle cx="60" cy="60" r="43" fill="url(#buddyGrad)" stroke="#ffffff" stroke-width="4" />
          <!-- Rosy cheeks -->
          <ellipse cx="36" cy="67" rx="7" ry="4.5" fill="#FF5E7E" opacity="0.55" />
          <ellipse cx="84" cy="67" rx="7" ry="4.5" fill="#FF5E7E" opacity="0.55" />
          <!-- Eyes -->
          @if (celebration.mood() === 'super-smile' || celebration.mood() === 'excited') {
            <path d="M36 53 Q43 44 50 53" stroke="#1E1B4B" stroke-width="4.5" fill="none" stroke-linecap="round" />
            <path d="M70 53 Q77 44 84 53" stroke="#1E1B4B" stroke-width="4.5" fill="none" stroke-linecap="round" />
          } @else {
            <circle cx="43" cy="52" r="5.5" fill="#1E1B4B" />
            <circle cx="77" cy="52" r="5.5" fill="#1E1B4B" />
            <circle cx="45" cy="50" r="2" fill="#fff" />
            <circle cx="79" cy="50" r="2" fill="#fff" />
          }
          <!-- Big Smile -->
          @if (celebration.mood() === 'super-smile' || celebration.mood() === 'excited') {
            <path d="M36 68 Q60 95 84 68 Z" fill="#E63946" stroke="#1E1B4B" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M47 78 Q60 88 73 78" fill="#FF85A1" />
          } @else {
            <path d="M40 68 Q60 86 80 68" stroke="#1E1B4B" stroke-width="4.5" fill="none" stroke-linecap="round" />
          }
        </svg>
      </button>

      <div class="buddy-bubble">
        <p>{{ celebration.bubbleText() }}</p>
        <div class="buddy-actions">
          <button type="button" class="mini-pill" (click)="askAiFact()" [disabled]="thinking()">
            {{ thinking() ? '✨ Thinking...' : '✨ Ask Buddy AI' }}
          </button>
          <button type="button" class="mini-pill word-btn" (click)="askWord.emit()">
            🔍 Ask Any Word
          </button>
          <button type="button" class="mini-pill speak" (click)="speakBubble()">🔊 Hear</button>
          <span class="ai-note">Buddy uses AI and can make mistakes.</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .buddy-bar {
      display: flex;
      align-items: center;
      gap: 14px;
      background: rgba(255, 255, 255, 0.84);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-radius: 28px;
      padding: 10px 16px;
      border: 2px solid rgba(255, 255, 255, 0.95);
      box-shadow: 0 16px 34px -10px rgba(46, 36, 108, 0.14), inset 0 2px 0 rgba(255, 255, 255, 0.95);
    }
    @media (max-width: 640px) {
      .buddy-bar {
        padding: 8px 12px;
        gap: 10px;
      }
      .buddy-face {
        width: 56px;
        height: 56px;
      }
      .ai-note {
        display: none;
      }
    }
    .buddy-face {
      flex-shrink: 0;
      width: 74px;
      height: 74px;
      border: none;
      background: transparent;
      padding: 0;
      transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .buddy-face:hover, .buddy-face.super {
      transform: scale(1.12) rotate(-4deg);
    }
    .buddy-svg {
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 6px 10px rgba(247, 127, 0, 0.3));
    }
    .rays {
      transform-origin: center;
      animation: spinSlow 16s linear infinite;
    }
    @keyframes spinSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .buddy-bubble {
      flex: 1;
      min-width: 0;
    }
    .buddy-bubble p {
      margin: 0 0 6px;
      font-size: clamp(0.95rem, 1.4vw, 1.15rem);
      font-weight: 600;
      color: #1e1b4b;
      line-height: 1.3;
    }
    .buddy-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .mini-pill {
      border: none;
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 0.85rem;
      font-weight: 700;
      background: #ede9fe;
      color: #5b21b6;
    }
    .mini-pill.speak {
      background: #dbeafe;
      color: #1d4ed8;
    }
    .mini-pill.word-btn {
      background: #fce7f3;
      color: #be185d;
    }
    .ai-note {
      align-self: center;
      font-size: 0.76rem;
      color: #64748b;
      font-weight: 600;
    }
  `],
})
export class MascotBuddyComponent {
  @Output() askWord = new EventEmitter<void>();
  readonly celebration = inject(CelebrationService);
  private readonly speech = inject(SpeechService);
  private readonly api = inject(ApiService);
  readonly thinking = signal(false);

  tickleBuddy(): void {
    const name = this.api.profile()?.name || 'friend';
    const msgs = [
      `Haha! That tickles, ${name}! Keep smiling! 😄🌟`,
      `You are a superstar artist, ${name}! 🎨✨`,
      `High five, ${name}! Let's learn something fun! 🙌💛`,
    ];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    this.speech.playSmileWin();
    this.celebration.cheer(msg, 'super-smile', true);
    this.speech.speak(msg);
  }

  speakBubble(): void {
    this.speech.speak(this.celebration.bubbleText());
  }

  async askAiFact(): Promise<void> {
    if (this.thinking()) return;
    this.thinking.set(true);
    this.celebration.say('Thinking of a happy fun fact for you... ✨', 'thinking');
    const topics = ['Rainbow Colors', 'Sweet Mangoes', 'Counting Stars', 'Friendly Animals', 'Drawing Rockets'];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const reply = await this.api.askBuddy('fun', topic);
    this.thinking.set(false);
    this.speech.playColorFill();
    this.celebration.cheer(reply, 'super-smile', false);
    this.speech.speak(reply);
  }
}
