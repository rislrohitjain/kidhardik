import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, computed, inject, signal } from '@angular/core';
import { DayItem, LearningItem, SubjectDetail } from '../models/learning.models';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';
import { ColoringStudioComponent } from './coloring-studio.component';
import { PoemsStudioComponent } from './poems-studio.component';

@Component({
  selector: 'app-subject-playground',
  standalone: true,
  imports: [ColoringStudioComponent, PoemsStudioComponent],
  template: `
    <div class="playground animate-pop">
      <div class="subject-banner" [style.background]="subject.gradient">
        <button type="button" class="back-btn" (click)="goHome.emit()">⬅️ All Subjects</button>
        <div class="banner-title">
          <span class="banner-icon">{{ subject.icon }}</span>
          <div>
            <h2>{{ subject.title }} <small>({{ subject.hindi_title }})</small></h2>
            <p>{{ subject.subtitle }}</p>
          </div>
        </div>
        @if (subject.id !== 'drawing' && subject.id !== 'poems') {
          <div class="mode-switch">
            <button type="button" class="mode-btn" [class.active]="mode() === 'learn'" (click)="setMode('learn')">
              📖 Learn
            </button>
            <button type="button" class="mode-btn" [class.active]="mode() === 'quiz'" (click)="startQuiz()">
              🎮 Smile Game
            </button>
          </div>
        }
      </div>

      @if (subject.id === 'drawing') {
        <app-coloring-studio [presetGuide]="presetGuide" [presetTab]="presetTab" [presetTpl]="presetTpl" />
      } @else if (subject.id === 'poems') {
        <app-poems-studio [presetLang]="presetPoemLang" [presetPoemId]="presetPoemId" />
      } @else if (mode() === 'quiz' && quizTarget()) {
        <div class="quiz-box animate-pop">
          <div class="quiz-prompt">
            <span class="quiz-q">Tap the picture for:</span>
            <h3 [style.color]="quizTarget()!.color">
              {{ quizTarget()!.label }}
              @if (quizTarget()!.word) {
                <span>({{ quizTarget()!.word }})</span>
              }
              @if (quizTarget()!.hindi) {
                <small class="hindi-sub">{{ quizTarget()!.hindi }}</small>
              }
            </h3>
            <button type="button" class="toy-btn blue" (click)="repeatQuizPrompt()">🔊 Say Again</button>
          </div>

          <div class="quiz-options">
            @for (opt of quizOptions(); track opt.id) {
              <button
                type="button"
                class="quiz-card"
                [style.--card-c]="opt.color"
                (click)="answerQuiz(opt)"
              >
                <span class="q-emoji">{{ opt.emoji }}</span>
                <span class="q-label">{{ opt.label }}</span>
              </button>
            }
          </div>
        </div>
      } @else {
        @if (subject.id === 'body') {
          <div class="body-hero-card">
            <div class="body-stage">
              <svg viewBox="0 0 260 280" class="kid-body-svg">
                <circle cx="130" cy="70" r="46" fill="#FFD6A5" stroke="#1E1B4B" stroke-width="4" class="body-part" (click)="tapBodyById('head')" />
                <!-- Hair -->
                <path d="M86 58 Q130 10 174 58 Q154 34 130 38 Q106 34 86 58 Z" fill="#1E1B4B" />
                <!-- Ears -->
                <circle cx="80" cy="72" r="12" fill="#FFADAD" stroke="#1E1B4B" stroke-width="3" class="body-part" (click)="tapBodyById('ears')" />
                <circle cx="180" cy="72" r="12" fill="#FFADAD" stroke="#1E1B4B" stroke-width="3" class="body-part" (click)="tapBodyById('ears')" />
                <!-- Eyes -->
                <circle cx="112" cy="64" r="8" fill="#1E1B4B" class="body-part" (click)="tapBodyById('eyes')" />
                <circle cx="148" cy="64" r="8" fill="#1E1B4B" class="body-part" (click)="tapBodyById('eyes')" />
                <circle cx="114" cy="61" r="2.5" fill="#fff" pointer-events="none" />
                <circle cx="150" cy="61" r="2.5" fill="#fff" pointer-events="none" />
                <!-- Nose -->
                <circle cx="130" cy="78" r="7" fill="#FF5E7E" class="body-part" (click)="tapBodyById('nose')" />
                <!-- Mouth -->
                <path d="M110 92 Q130 112 150 92" stroke="#E63946" stroke-width="5.5" fill="none" stroke-linecap="round" class="body-part" (click)="tapBodyById('mouth')" />
                <!-- Torso -->
                <rect x="88" y="120" width="84" height="84" rx="26" fill="#4CC9F0" stroke="#1E1B4B" stroke-width="4" />
                <!-- Heart -->
                <text x="130" y="168" text-anchor="middle" font-size="34" class="body-part" (click)="tapBodyById('heart')">❤️</text>
                <!-- Arms & Hands -->
                <rect x="40" y="126" width="44" height="24" rx="12" fill="#FFD6A5" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('hands')" />
                <rect x="176" y="126" width="44" height="24" rx="12" fill="#FFD6A5" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('hands')" />
                <!-- Legs & Feet -->
                <rect x="96" y="204" width="24" height="50" rx="10" fill="#4361EE" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('legs')" />
                <rect x="140" y="204" width="24" height="50" rx="10" fill="#4361EE" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('legs')" />
                <ellipse cx="104" cy="260" rx="20" ry="11" fill="#FF5E7E" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('feet')" />
                <ellipse cx="156" cy="260" rx="20" ry="11" fill="#FF5E7E" stroke="#1E1B4B" stroke-width="3.5" class="body-part" (click)="tapBodyById('feet')" />
              </svg>
            </div>
            <div class="body-tip">
              <h3>👆 Tap my Eyes, Nose, Ears, Smile, Heart, Hands or Feet!</h3>
              <p>{{ activeBodyAction() }}</p>
            </div>
          </div>
        }

        @if (subject.id === 'months' && days.length > 0) {
          <div class="days-strip">
            <h3>🌈 7 Happy Days of the Week</h3>
            <div class="days-row">
              @for (d of days; track d.id) {
                <button type="button" class="day-chip" [style.background]="d.color" (click)="tapDay(d)">
                  <span>{{ d.emoji }}</span>
                  <strong>{{ d.label }}</strong>
                  <small>{{ d.hindi }}</small>
                </button>
              }
            </div>
          </div>
        }

        @if (spotlightItem(); as active) {
          <section class="spotlight-stage animate-pop" [style.--sp-color]="active.color">
            <div class="spotlight-visual-box">
              <div class="spotlight-ring" [class]="'motion-' + (active.motion || 'bounce')">
                <span class="spotlight-emoji">{{ active.emoji }}</span>
              </div>
              @if (active.sfx) {
                <span class="sfx-chip">🔊 {{ active.sfx }}</span>
              }
            </div>

            <div class="spotlight-info">
              <span class="sp-counter">{{ spotlightIndex() + 1 }} / {{ subject.items.length }}</span>
              <h2 class="sp-title">{{ active.label }}</h2>
              @if (active.word || active.hindi) {
                <p class="sp-sub">
                  {{ active.word || '' }}
                  @if (active.word && active.hindi) { &bull; }
                  {{ active.hindi || '' }}
                </p>
              }
              @if (active.fact || active.phonics || active.action || active.season || active.sound || active.english) {
                <p class="sp-fact">
                  {{ active.fact || active.phonics || active.action || active.season || active.sound || active.english }}
                </p>
              }

              <div class="sp-controls">
                <button type="button" class="toy-btn blue" (click)="stepSpotlight(-1)">⬅️ Prev</button>
                <button type="button" class="toy-btn" (click)="selectItem(active)">🔊 Play Sound &amp; Voice</button>
                <button type="button" class="toy-btn blue" (click)="stepSpotlight(1)">➡️ Next</button>
                <button type="button" class="toy-btn purple" (click)="toggleAutoPlay()">
                  {{ autoPlaying() ? '⏸️ Pause' : '▶️ Auto-Play' }}
                </button>
                <button type="button" class="toy-btn gold" (click)="rewardItem(active)">⭐ +2 Stars</button>
              </div>
            </div>
          </section>
        }

        @if (subject.items.length > 15) {
          <div class="search-strip">
            <input
              type="search"
              class="search-input"
              [value]="searchText()"
              (input)="onSearch($event)"
              [placeholder]="'🔍 Search ' + subject.items.length + ' items in ' + subject.title + '...'"
              aria-label="Search items"
            />
            <span class="count-pill">{{ filteredItems().length }} / {{ subject.items.length }}</span>
          </div>
        }

        <div class="items-grid">
          @for (item of filteredItems(); track item.id) {
            <div
              class="item-card"
              [class.active]="selectedItem()?.id === item.id"
              [style.--item-color]="item.color"
              tabindex="0"
              (click)="selectItem(item)"
              (keydown.enter)="selectItem(item)"
            >
              <div class="item-top">
                <span class="item-emoji" [class]="selectedItem()?.id === item.id ? 'motion-' + (item.motion || 'bounce') : ''">
                  {{ item.emoji }}
                </span>
                <span class="color-tag" [style.background]="item.color"></span>
              </div>
              <div class="item-label">{{ item.label }}</div>
              @if (item.word) {
                <div class="item-word">{{ item.word }}</div>
              }
              @if (item.hindi) {
                <div class="item-hindi">{{ item.hindi }}</div>
              }
              @if (item.phonics || item.fact || item.action || item.season || item.sound || item.english) {
                <div class="item-meta">
                  {{ item.phonics || item.fact || item.action || item.season || item.sound || item.english }}
                </div>
              }
              <div class="item-actions" (click)="$event.stopPropagation()">
                <button type="button" class="act-btn hear" (click)="selectItem(item)">🔊 Hear</button>
                <button type="button" class="act-btn trace" (click)="openTraceFor(item)">✏️ Draw</button>
                <button type="button" class="act-btn star" (click)="rewardItem(item)">⭐ Got It!</button>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .playground {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .subject-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 18px 22px;
      border-radius: 30px;
      color: #fff;
      border: 4px solid rgba(255, 255, 255, 0.7);
      box-shadow: 0 14px 30px rgba(30, 27, 75, 0.18);
    }
    .back-btn {
      border: none;
      border-radius: 999px;
      padding: 11px 18px;
      font-weight: 700;
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.94);
      color: #1e1b4b;
    }
    .banner-title {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
      min-width: 210px;
    }
    .banner-icon {
      font-size: clamp(2.2rem, 4vw, 3.2rem);
    }
    .banner-title h2 {
      margin: 0;
      font-size: clamp(1.3rem, 2.5vw, 2rem);
    }
    .banner-title small {
      font-weight: 500;
      opacity: 0.92;
      font-size: 0.75em;
    }
    .banner-title p {
      margin: 2px 0 0;
      opacity: 0.92;
    }
    .mode-switch {
      display: flex;
      gap: 8px;
      background: rgba(255, 255, 255, 0.24);
      padding: 6px;
      border-radius: 999px;
    }
    .mode-btn {
      border: none;
      border-radius: 999px;
      padding: 10px 18px;
      font-weight: 700;
      font-size: 1rem;
      background: transparent;
      color: #fff;
    }
    .mode-btn.active {
      background: #fff;
      color: #1e1b4b;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 16px;
    }
    .item-card {
      background: rgba(255, 255, 255, 0.84);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-radius: 30px;
      padding: 16px;
      border: 2.5px solid rgba(255, 255, 255, 0.96);
      box-shadow: 0 7px 0 color-mix(in srgb, var(--item-color, #4361ee) 26%, transparent), 0 14px 28px rgba(30, 27, 75, 0.09), inset 0 2px 0 rgba(255, 255, 255, 0.9);
      display: flex;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .item-card:hover, .item-card.active {
      transform: translateY(-6px) scale(1.02);
      border-color: var(--item-color, #4361ee);
      box-shadow: 0 10px 0 color-mix(in srgb, var(--item-color, #4361ee) 36%, transparent), 0 18px 32px rgba(30, 27, 75, 0.13);
    }
    .item-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .item-emoji {
      font-size: clamp(2.4rem, 4vw, 3.3rem);
      line-height: 1.1;
    }
    .color-tag {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid #fff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
    }
    .item-label {
      font-size: clamp(1.35rem, 2.2vw, 1.8rem);
      font-weight: 700;
      color: #1e1b4b;
    }
    .item-word {
      font-weight: 700;
      color: #4338ca;
      font-size: 1.05rem;
    }
    .item-hindi {
      font-weight: 600;
      color: #be185d;
      font-size: 1rem;
    }
    .item-meta {
      font-size: 0.9rem;
      color: #475569;
    }
    .item-actions {
      margin-top: auto;
      padding-top: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .act-btn {
      flex: 1;
      border: none;
      border-radius: 14px;
      padding: 8px 6px;
      font-weight: 700;
      font-size: 0.85rem;
      white-space: nowrap;
    }
    .act-btn.hear { background: #dbeafe; color: #1d4ed8; }
    .act-btn.trace { background: #fce7f3; color: #be185d; }
    .act-btn.star { background: #fef3c7; color: #b45309; }

    .body-hero-card {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
      background: rgba(255, 255, 255, 0.92);
      border-radius: 30px;
      padding: 20px;
      border: 4px solid #fff;
    }
    .body-stage {
      width: 230px;
      margin: 0 auto;
    }
    .kid-body-svg {
      width: 100%;
      height: auto;
    }
    .body-part {
      cursor: pointer;
      transition: transform 0.15s;
    }
    .body-part:hover {
      filter: brightness(1.08);
    }
    .body-tip {
      flex: 1;
      min-width: 220px;
    }
    .body-tip h3 {
      margin: 0 0 8px;
      font-size: 1.35rem;
    }
    .body-tip p {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      color: #0284c7;
    }

    .days-strip {
      background: rgba(255, 255, 255, 0.9);
      border-radius: 28px;
      padding: 16px 20px;
      border: 3px solid #fff;
    }
    .days-strip h3 {
      margin: 0 0 12px;
    }
    .days-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 10px;
    }
    .day-chip {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      border: none;
      border-radius: 20px;
      padding: 12px 8px;
      color: #1e1b4b;
      box-shadow: 0 6px 0 rgba(0, 0, 0, 0.12);
    }
    .day-chip span { font-size: 1.7rem; }

    .quiz-box {
      background: rgba(255, 255, 255, 0.94);
      border-radius: 32px;
      padding: clamp(20px, 4vw, 36px);
      border: 4px solid #fff;
      text-align: center;
    }
    .quiz-prompt h3 {
      margin: 8px 0 14px;
      font-size: clamp(1.8rem, 4vw, 2.8rem);
    }
    .hindi-sub {
      display: block;
      font-size: 0.6em;
      color: #475569;
    }
    .quiz-options {
      margin-top: 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 16px;
    }
    .quiz-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 24px 16px;
      border-radius: 28px;
      border: 4px solid var(--card-c, #4361ee);
      background: #fff;
      box-shadow: 0 10px 0 color-mix(in srgb, var(--card-c, #4361ee) 30%, transparent);
      transition: transform 0.15s;
    }
    .quiz-card:hover {
      transform: translateY(-5px) scale(1.03);
    }
    .q-emoji {
      font-size: clamp(3rem, 6vw, 4.5rem);
    }
    .q-label {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e1b4b;
    }

    /* Single-item Animated Motion Spotlight Stage */
    .spotlight-stage {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
      background: rgba(255, 255, 255, 0.96);
      border-radius: 34px;
      padding: clamp(18px, 3vw, 30px);
      border: 4px solid var(--sp-color, #4361ee);
      box-shadow: 0 14px 0 color-mix(in srgb, var(--sp-color, #4361ee) 25%, transparent), 0 22px 44px rgba(30, 27, 75, 0.14);
    }
    .spotlight-visual-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      margin: 0 auto;
    }
    .spotlight-ring {
      width: clamp(140px, 22vw, 200px);
      height: clamp(140px, 22vw, 200px);
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #ffffff 0%, color-mix(in srgb, var(--sp-color, #4361ee) 22%, #fff) 100%);
      border: 5px solid var(--sp-color, #4361ee);
      display: grid;
      place-items: center;
      box-shadow: 0 12px 28px color-mix(in srgb, var(--sp-color, #4361ee) 32%, transparent);
    }
    .spotlight-emoji {
      font-size: clamp(4.6rem, 9vw, 6.8rem);
      line-height: 1;
    }
    .sfx-chip {
      background: #1e1b4b;
      color: #fff;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
    }
    .spotlight-info {
      flex: 1;
      min-width: 240px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .sp-counter {
      align-self: flex-start;
      background: #ede9fe;
      color: #5b21b6;
      padding: 4px 12px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 0.85rem;
    }
    .sp-title {
      margin: 0;
      font-size: clamp(1.9rem, 4vw, 3.2rem);
      color: #1e1b4b;
      line-height: 1.1;
    }
    .sp-sub {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 700;
      color: #be185d;
    }
    .sp-fact {
      margin: 0;
      font-size: 1.05rem;
      color: #475569;
    }
    .sp-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 8px;
    }
    .search-strip {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.9);
      padding: 10px 14px;
      border-radius: 22px;
      border: 3px solid #fff;
    }
    .search-input {
      flex: 1;
      border: 2px solid #e0e7ff;
      border-radius: 16px;
      padding: 10px 14px;
      font-size: 1rem;
      font-weight: 600;
      color: #1e1b4b;
    }
    .count-pill {
      background: #e0e7ff;
      color: #3730a3;
      padding: 7px 14px;
      border-radius: 999px;
      font-weight: 700;
      white-space: nowrap;
    }

    /* Live Motion Keyframes */
    .motion-bounce { animation: mBounce 1.1s ease-in-out infinite; }
    .motion-jump { animation: mJump 0.95s ease-in-out infinite; }
    .motion-wiggle { animation: mWiggle 0.9s ease-in-out infinite; }
    .motion-flap { animation: mFlap 0.75s ease-in-out infinite; }
    .motion-zoom { animation: mZoom 1.2s ease-in-out infinite; }
    .motion-spin { animation: mSpin 4s linear infinite; }
    .motion-pulse { animation: mPulse 1.3s ease-in-out infinite; }
    .motion-swing { animation: mSwing 1.6s ease-in-out infinite; }
    .motion-float { animation: mFloat 2.2s ease-in-out infinite; }
    .motion-buzz { animation: mBuzz 0.3s linear infinite; }

    @keyframes mBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
    @keyframes mJump { 0%, 100% { transform: translateY(0) scale(1); } 45% { transform: translateY(-18px) scale(1.08); } }
    @keyframes mWiggle { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
    @keyframes mFlap { 0%, 100% { transform: scaleX(1) translateY(0); } 50% { transform: scaleX(1.16) scaleY(0.86) translateY(-10px); } }
    @keyframes mZoom { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(14px) scale(1.06); } }
    @keyframes mSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes mPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }
    @keyframes mSwing { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
    @keyframes mFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
    @keyframes mBuzz { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(3px, -3px); } 75% { transform: translate(-3px, 3px); } }
  `],
})
export class SubjectPlaygroundComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) subject!: SubjectDetail;
  @Input() days: DayItem[] = [];
  @Input() presetGuide: string | null = null;
  @Input() presetTab: 'fill' | 'draw' | '3d' | null = null;
  @Input() presetTpl: string | null = null;
  @Input() presetPoemLang: 'all' | 'en' | 'hi' | null = null;
  @Input() presetPoemId: string | null = null;
  @Output() goHome = new EventEmitter<void>();
  @Output() launchDraw = new EventEmitter<string>();

  private readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);
  private readonly api = inject(ApiService);

  readonly mode = signal<'learn' | 'quiz'>('learn');
  readonly selectedItem = signal<LearningItem | null>(null);
  readonly activeBodyAction = signal('Tap any body part to wiggle and learn!');
  readonly quizTarget = signal<LearningItem | null>(null);
  readonly quizOptions = signal<LearningItem[]>([]);
  readonly searchText = signal('');
  readonly autoPlaying = signal(false);

  private autoTimer: ReturnType<typeof setInterval> | null = null;

  readonly spotlightItem = computed(() => this.selectedItem() || this.subject?.items?.[0] || null);

  readonly spotlightIndex = computed(() => {
    const active = this.spotlightItem();
    if (!active) return 0;
    const idx = this.subject.items.findIndex((i) => i.id === active.id);
    return idx >= 0 ? idx : 0;
  });

  readonly filteredItems = computed(() => {
    const q = this.searchText().trim().toLowerCase();
    if (!q) return this.subject.items;
    return this.subject.items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.hindi && i.hindi.toLowerCase().includes(q)) ||
        (i.word && i.word.toLowerCase().includes(q)) ||
        (i.fact && i.fact.toLowerCase().includes(q)),
    );
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subject']) {
      this.stopAutoPlay();
      this.mode.set('learn');
      this.searchText.set('');
      this.selectedItem.set(this.subject?.items?.[0] || null);
      this.quizTarget.set(null);
      this.speech.speak(`Let's explore ${this.subject.title}!`);
    }
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  onSearch(e: Event): void {
    this.searchText.set((e.target as HTMLInputElement).value || '');
  }

  setMode(m: 'learn' | 'quiz'): void {
    this.stopAutoPlay();
    this.mode.set(m);
    this.speech.playPop();
  }

  selectItem(item: LearningItem): void {
    this.selectedItem.set(item);
    if (item.sfx) {
      this.speech.playItemSfx(item.sfx);
    } else {
      this.speech.playPop();
    }
    const isHindi = this.subject.id === 'hindi';
    this.speech.speak(item.speak, isHindi ? 'hi' : 'en');
    this.celebration.say(`${item.emoji} ${item.label}${item.word ? ' - ' + item.word : ''}!`, 'happy');
  }

  stepSpotlight(delta: number): void {
    const items = this.subject.items;
    if (!items.length) return;
    const nextIdx = (this.spotlightIndex() + delta + items.length) % items.length;
    this.selectItem(items[nextIdx]);
  }

  toggleAutoPlay(): void {
    if (this.autoPlaying()) {
      this.stopAutoPlay();
      return;
    }
    this.autoPlaying.set(true);
    this.stepSpotlight(1);
    this.autoTimer = setInterval(() => {
      this.stepSpotlight(1);
    }, 3400);
  }

  private stopAutoPlay(): void {
    this.autoPlaying.set(false);
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  rewardItem(item: LearningItem): void {
    this.speech.playSmileWin();
    this.celebration.cheer(`Superstar! You learned ${item.label}! +2 Stars! 🌟`, 'super-smile', true);
    this.api.awardStars(this.subject.id, item.id, 'learn', 2);
  }

  openTraceFor(item: LearningItem): void {
    this.launchDraw.emit(item.label.slice(0, 2));
  }

  tapBodyById(id: string): void {
    const alias: Record<string, string> = {
      eyes: 'eye',
      ears: 'ear',
      hands: 'hand',
      legs: 'leg',
      feet: 'foot',
    };
    const lookup = alias[id] || id;
    const found = this.subject.items.find((i) => i.id === id || i.id === lookup);
    if (!found) return;
    this.activeBodyAction.set(`${found.emoji} ${found.label} — ${found.fact || found.action || ''}`);
    this.selectItem(found);
    this.rewardItem(found);
  }

  tapDay(d: DayItem): void {
    this.speech.playPop();
    this.speech.speak(`${d.label}! In Hindi, ${d.hindi}!`);
    this.celebration.cheer(`${d.emoji} Happy ${d.label}! (${d.hindi}) 🌟`, 'super-smile', false);
  }

  startQuiz(): void {
    this.mode.set('quiz');
    this.nextQuestion();
  }

  private nextQuestion(): void {
    const items = this.subject.items;
    if (items.length < 2) return;
    const target = items[Math.floor(Math.random() * items.length)];
    const pool = items.filter((i) => i.id !== target.id);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [target, ...shuffled].sort(() => Math.random() - 0.5);
    this.quizTarget.set(target);
    this.quizOptions.set(options);
    this.repeatQuizPrompt();
  }

  repeatQuizPrompt(): void {
    const t = this.quizTarget();
    if (!t) return;
    const label = t.word ? `${t.label} for ${t.word}` : t.label;
    this.speech.speak(`Find ${label}!`, this.subject.id === 'hindi' ? 'hi' : 'en');
  }

  answerQuiz(opt: LearningItem): void {
    const target = this.quizTarget();
    if (!target) return;
    if (opt.id === target.id) {
      this.speech.playSmileWin();
      this.celebration.cheer(`Yay! You found ${target.label}! Giant Smile! 😄⭐`, 'super-smile', true);
      this.speech.speak(`Yay! Great job! That is ${target.label}!`);
      this.api.awardStars(this.subject.id, target.id, 'quiz', 2);
      setTimeout(() => this.nextQuestion(), 1400);
    } else {
      this.speech.playOops();
      this.celebration.say(`Oops, that is ${opt.label}! Try finding ${target.label}! 💪`, 'thinking');
      this.speech.speak(`That is ${opt.label}. Try again!`);
    }
  }
}
