import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, LookupItem } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';

const EXTRA_VISUALS: Record<string, { emoji: string; color: string; motion: string; sfx: string }> = {
  dinosaur: { emoji: '🦕', color: '#06D6A0', motion: 'bounce', sfx: 'roar' },
  dino: { emoji: '🦖', color: '#06D6A0', motion: 'jump', sfx: 'roar' },
  unicorn: { emoji: '🦄', color: '#EC4899', motion: 'float', sfx: 'sparkle' },
  robot: { emoji: '🤖', color: '#4361EE', motion: 'wiggle', sfx: 'sparkle' },
  'ice cream': { emoji: '🍦', color: '#FF85A1', motion: 'bounce', sfx: 'sparkle' },
  cake: { emoji: '🎂', color: '#FF5E7E', motion: 'bounce', sfx: 'sparkle' },
  chocolate: { emoji: '🍫', color: '#6F4E37', motion: 'wiggle', sfx: 'pop' },
  moon: { emoji: '🌙', color: '#8338EC', motion: 'float', sfx: 'sparkle' },
  sun: { emoji: '🌞', color: '#FFB703', motion: 'spin', sfx: 'sparkle' },
  star: { emoji: '⭐', color: '#FFB703', motion: 'pulse', sfx: 'sparkle' },
  flower: { emoji: '🌸', color: '#FF85A1', motion: 'swing', sfx: 'sparkle' },
  rose: { emoji: '🌹', color: '#E63946', motion: 'swing', sfx: 'sparkle' },
  tree: { emoji: '🌳', color: '#38B000', motion: 'swing', sfx: 'wind' },
  house: { emoji: '🏠', color: '#06D6A0', motion: 'bounce', sfx: 'doorbell' },
  ball: { emoji: '⚽', color: '#4361EE', motion: 'jump', sfx: 'boing' },
  kite: { emoji: '🪁', color: '#FB5607', motion: 'float', sfx: 'wind' },
  crown: { emoji: '👑', color: '#FFB703', motion: 'pulse', sfx: 'sparkle' },
  book: { emoji: '📖', color: '#4361EE', motion: 'bounce', sfx: 'sparkle' },
  india: { emoji: '🇮🇳', color: '#FF9F1C', motion: 'swing', sfx: 'sparkle' },
  diwali: { emoji: '🪔', color: '#FFB703', motion: 'pulse', sfx: 'sparkle' },
  holi: { emoji: '🎨', color: '#EC4899', motion: 'bounce', sfx: 'sparkle' },
  santa: { emoji: '🎅', color: '#E63946', motion: 'bounce', sfx: 'bell' },
  birthday: { emoji: '🎉', color: '#FF5E7E', motion: 'jump', sfx: 'sparkle' },
  balloon: { emoji: '🎈', color: '#FF3B5C', motion: 'float', sfx: 'pop' },
  pizza: { emoji: '🍕', color: '#FB5607', motion: 'wiggle', sfx: 'pop' },
  milk: { emoji: '🥛', color: '#4CC9F0', motion: 'bounce', sfx: 'splash' },
  water: { emoji: '💧', color: '#00BBF9', motion: 'bounce', sfx: 'splash' },
  fish: { emoji: '🐠', color: '#00BBF9', motion: 'swing', sfx: 'splash' },
};

@Component({
  selector: 'app-ask-word-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="ask-card animate-pop" (click)="$event.stopPropagation()">
        <div class="ask-head">
          <h2>🔍 Ask Any Word &amp; See Picture!</h2>
          <button type="button" class="close-btn" (click)="close.emit()">✖️</button>
        </div>

        <form (ngSubmit)="searchWord()" class="ask-form">
          <input
            type="text"
            name="wordQuery"
            [(ngModel)]="query"
            placeholder="Type or speak any word (e.g. Lion, Taj Mahal, Mango, Tabla)"
            class="ask-input"
            autocomplete="off"
          />
          <button type="button" class="toy-btn purple mic-btn" (click)="listenVoice()" [disabled]="listening()">
            {{ listening() ? '🎙️ Listening...' : '🎤 Speak' }}
          </button>
          <button type="submit" class="toy-btn" [disabled]="loading() || !query.trim()">
            {{ loading() ? 'Finding...' : '✨ Show Picture' }}
          </button>
        </form>

        <div class="quick-chips">
          @for (chip of quickWords; track chip.word) {
            <button type="button" class="q-chip" (click)="quickAsk(chip.word)">
              {{ chip.emoji }} {{ chip.word }}
            </button>
          }
        </div>

        @if (activeItem(); as item) {
          <div class="result-stage animate-pop" [style.--res-color]="item.color">
            <div class="result-visual">
              @if (matchedArtwork()) {
                <img
                  [src]="matchedArtwork()!.image_data"
                  [alt]="matchedArtwork()!.title"
                  class="db-art-img"
                />
                <span class="db-badge">🎨 From Saved Gallery DB</span>
              } @else {
                <div class="anim-circle" [class]="'motion-' + (item.motion || 'bounce')">
                  <span class="big-emoji">{{ item.emoji }}</span>
                </div>
                <span class="db-badge">{{ item.subject_title }}</span>
              }
            </div>

            <div class="result-body">
              <h3>{{ item.label }}</h3>
              @if (item.hindi || item.word) {
                <p class="res-sub">
                  {{ item.word || '' }}
                  @if (item.word && item.hindi) { &bull; }
                  {{ item.hindi || '' }}
                </p>
              }
              <p class="res-speak">{{ item.speak }}</p>

              <div class="res-actions">
                <button type="button" class="toy-btn blue" (click)="replayItem(item)">🔊 Hear &amp; Sound</button>
                <button type="button" class="toy-btn green" (click)="drawThis.emit(item.label.slice(0, 2))">
                  ✏️ Draw This
                </button>
                <button type="button" class="toy-btn gold" (click)="giveStar(item)">⭐ +2 Stars</button>
              </div>
            </div>
          </div>
        }

        @if (matches().length > 1) {
          <div class="more-matches">
            <span>More pictures found in our library:</span>
            <div class="more-row">
              @for (m of matches().slice(0, 8); track m.subject_id + '-' + m.id) {
                <button
                  type="button"
                  class="more-chip"
                  [class.active]="activeItem()?.id === m.id && activeItem()?.subject_id === m.subject_id"
                  (click)="pickMatch(m)"
                >
                  {{ m.emoji }} {{ m.label }} <small>({{ m.subject_title }})</small>
                </button>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 95;
    }
    .ask-card {
      width: min(860px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      background: #fff;
      border-radius: 32px;
      padding: clamp(18px, 3vw, 28px);
      box-shadow: 0 28px 64px rgba(0, 0, 0, 0.35);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .ask-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .ask-head h2 { margin: 0; color: #1e1b4b; }
    .close-btn {
      border: none;
      background: #f1f5f9;
      border-radius: 50%;
      width: 44px;
      height: 44px;
      font-size: 1.15rem;
    }
    .ask-form {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .ask-input {
      flex: 1;
      min-width: 210px;
      padding: 12px 16px;
      border-radius: 20px;
      border: 3px solid #c7d2fe;
      font-size: 1.1rem;
      font-weight: 600;
      color: #1e1b4b;
    }
    .ask-input:focus {
      outline: none;
      border-color: #ff5e7e;
    }
    .quick-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .q-chip {
      border: 2px solid #e0e7ff;
      background: #f8fafc;
      color: #1e1b4b;
      border-radius: 999px;
      padding: 7px 14px;
      font-weight: 700;
      font-size: 0.92rem;
    }
    .result-stage {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 22px;
      background: linear-gradient(135deg, #ffffff 0%, color-mix(in srgb, var(--res-color, #4361ee) 14%, #fff) 100%);
      border: 4px solid var(--res-color, #4361ee);
      border-radius: 28px;
      padding: 20px;
    }
    .result-visual {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      margin: 0 auto;
    }
    .anim-circle {
      width: 164px;
      height: 164px;
      border-radius: 50%;
      background: #fff;
      border: 5px solid var(--res-color, #4361ee);
      display: grid;
      place-items: center;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.12);
    }
    .big-emoji {
      font-size: 5.5rem;
      line-height: 1;
    }
    .db-art-img {
      width: 190px;
      height: 150px;
      object-fit: contain;
      background: #fff;
      border-radius: 20px;
      border: 4px solid var(--res-color, #4361ee);
      padding: 6px;
    }
    .db-badge {
      background: #1e1b4b;
      color: #fff;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .result-body {
      flex: 1;
      min-width: 230px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .result-body h3 {
      margin: 0;
      font-size: clamp(1.7rem, 3.5vw, 2.5rem);
      color: #1e1b4b;
    }
    .res-sub {
      margin: 0;
      font-weight: 700;
      color: #be185d;
      font-size: 1.1rem;
    }
    .res-speak {
      margin: 0;
      font-size: 1.05rem;
      color: #334155;
      line-height: 1.45;
    }
    .res-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 6px;
    }
    .more-matches {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .more-matches span {
      font-weight: 700;
      color: #475569;
    }
    .more-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .more-chip {
      border: 2px solid #cbd5e1;
      background: #fff;
      border-radius: 999px;
      padding: 7px 12px;
      font-weight: 700;
      font-size: 0.9rem;
    }
    .more-chip.active {
      background: #4361ee;
      border-color: #4361ee;
      color: #fff;
    }

    .motion-bounce { animation: awBounce 1.1s ease-in-out infinite; }
    .motion-jump { animation: awJump 0.95s ease-in-out infinite; }
    .motion-wiggle { animation: awWiggle 0.9s ease-in-out infinite; }
    .motion-flap { animation: awFlap 0.75s ease-in-out infinite; }
    .motion-zoom { animation: awZoom 1.2s ease-in-out infinite; }
    .motion-spin { animation: awSpin 4s linear infinite; }
    .motion-pulse { animation: awPulse 1.3s ease-in-out infinite; }
    .motion-swing { animation: awSwing 1.6s ease-in-out infinite; }
    .motion-float { animation: awFloat 2.2s ease-in-out infinite; }
    .motion-buzz { animation: awBuzz 0.3s linear infinite; }

    @keyframes awBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes awJump { 0%, 100% { transform: translateY(0) scale(1); } 45% { transform: translateY(-14px) scale(1.06); } }
    @keyframes awWiggle { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-9deg); } 75% { transform: rotate(9deg); } }
    @keyframes awFlap { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(1.14) scaleY(0.88); } }
    @keyframes awZoom { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(10px) scale(1.05); } }
    @keyframes awSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes awPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
    @keyframes awSwing { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
    @keyframes awFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
    @keyframes awBuzz { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(3px, -3px); } 75% { transform: translate(-3px, 3px); } }
  `],
})
export class AskWordModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() drawThis = new EventEmitter<string>();

  private readonly api = inject(ApiService);
  private readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);

  query = '';
  readonly loading = signal(false);
  readonly listening = signal(false);
  readonly matches = signal<LookupItem[]>([]);
  readonly activeItem = signal<LookupItem | null>(null);
  readonly matchedArtwork = signal<{ title: string; image_data: string } | null>(null);

  readonly quickWords = [
    { word: 'Lion', emoji: '🦁' },
    { word: 'Taj Mahal', emoji: '🕌' },
    { word: 'Mango', emoji: '🥭' },
    { word: 'Train', emoji: '🚂' },
    { word: 'Tabla', emoji: '🥁' },
    { word: 'Pencil', emoji: '✏️' },
    { word: 'Dinosaur', emoji: '🦕' },
    { word: 'Rainbow', emoji: '🌈' },
  ];

  quickAsk(word: string): void {
    this.query = word;
    this.searchWord();
  }

  async searchWord(): Promise<void> {
    const clean = this.query.trim();
    if (!clean || this.loading()) return;
    this.loading.set(true);
    this.matchedArtwork.set(null);

    const res = await this.api.lookupWord(clean);
    if (res.artworks.length > 0) {
      this.matchedArtwork.set(res.artworks[0]);
    }

    if (res.items.length > 0) {
      this.matches.set(res.items);
      this.pickMatch(res.items[0]);
      this.loading.set(false);
      return;
    }

    // Check extra visual dictionary + Buddy AI explanation
    const lower = clean.toLowerCase();
    const extraKey = Object.keys(EXTRA_VISUALS).find((k) => lower.includes(k));
    const vis = extraKey
      ? EXTRA_VISUALS[extraKey]
      : { emoji: '🌟', color: '#9B5DE5', motion: 'bounce', sfx: 'sparkle' };

    const aiReply = await this.api.askBuddy('discovery', clean);
    const synthetic: LookupItem = {
      id: lower,
      label: clean.charAt(0).toUpperCase() + clean.slice(1),
      emoji: vis.emoji,
      color: vis.color,
      motion: vis.motion,
      sfx: vis.sfx,
      speak: aiReply,
      subject_id: 'buddy',
      subject_title: 'Buddy Discovery',
    };
    this.matches.set([synthetic]);
    this.pickMatch(synthetic);
    this.loading.set(false);
  }

  pickMatch(item: LookupItem): void {
    this.activeItem.set(item);
    this.replayItem(item);
  }

  replayItem(item: LookupItem): void {
    if (item.sfx) {
      this.speech.playItemSfx(item.sfx);
    } else {
      this.speech.playPop();
    }
    this.speech.speak(item.speak);
  }

  giveStar(item: LookupItem): void {
    this.speech.playSmileWin();
    this.celebration.cheer(`Yay! You discovered ${item.label}! +2 Stars! 🌟`, 'super-smile', true);
    this.api.awardStars(item.subject_id || 'discovery', item.id, 'ask-word', 2);
  }

  listenVoice(): void {
    if (typeof window === 'undefined') return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      this.celebration.say('Voice input works in Chrome/Edge — or type any word right here! 😊', 'happy');
      return;
    }

    try {
      const rec = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      this.listening.set(true);
      rec.onresult = (ev) => {
        const spoken = ev.results?.[0]?.[0]?.transcript || '';
        if (spoken.trim()) {
          this.query = spoken.trim();
          this.searchWord();
        }
      };
      rec.onerror = () => this.listening.set(false);
      rec.onend = () => this.listening.set(false);
      rec.start();
    } catch {
      this.listening.set(false);
    }
  }
}
