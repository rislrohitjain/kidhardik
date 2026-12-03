import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AVATAR_OPTIONS, CRAYON_COLORS, KidProfile } from '../models/learning.models';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';

@Component({
  selector: 'app-welcome-gate',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="welcome-backdrop animate-pop">
      <div class="welcome-card">
        <a href="/" class="welcome-logo-link" title="KidHardik Home">
          <img src="/logo.png" alt="KidHardik Logo" class="welcome-logo animate-float" />
          <span class="welcome-brand-title">KidHardik &bull; Care &amp; Growth</span>
        </a>
        <h1>Hello Little Star!</h1>
        <p class="lead">Enter your name to start coloring, 3D drawing &amp; smiling games!</p>

        <form (ngSubmit)="submit()" class="welcome-form">
          <label class="field-label" for="kidNameInput">What is your name?</label>
          <input
            id="kidNameInput"
            name="kidName"
            type="text"
            [(ngModel)]="kidName"
            placeholder="Type name e.g. Hardik"
            maxlength="30"
            autocomplete="off"
            class="name-input"
            required
          />

          <div class="section-block">
            <span class="field-label">Pick Your Smiling Buddy</span>
            <div class="avatar-row">
              @for (av of avatars; track av.id) {
                <button
                  type="button"
                  class="avatar-chip"
                  [class.selected]="selectedAvatar() === av.id"
                  [style.--av-bg]="av.bg"
                  (click)="pickAvatar(av.id, av.name)"
                >
                  <span class="emoji">{{ av.emoji }}</span>
                  <span class="av-name">{{ av.name }}</span>
                </button>
              }
            </div>
          </div>

          <div class="two-cols">
            <div class="section-block">
              <span class="field-label">Age</span>
              <div class="age-row">
                @for (a of [3, 4, 5, 6]; track a) {
                  <button
                    type="button"
                    class="age-pill"
                    [class.selected]="selectedAge() === a"
                    (click)="selectedAge.set(a)"
                  >
                    {{ a }} yrs
                  </button>
                }
              </div>
            </div>

            <div class="section-block">
              <span class="field-label">Favorite Color</span>
              <div class="color-row">
                @for (c of favColors; track c.hex) {
                  <button
                    type="button"
                    class="color-dot"
                    [style.background]="c.hex"
                    [class.selected]="selectedColor() === c.hex"
                    [attr.aria-label]="c.name"
                    (click)="selectedColor.set(c.hex)"
                  ></button>
                }
              </div>
            </div>
          </div>

          <div class="section-block">
            <span class="field-label">Voice Style (All Audios)</span>
            <div class="age-row">
              <button
                type="button"
                class="age-pill"
                [class.selected]="speech.voiceMode() === 'both'"
                (click)="speech.setVoiceMode('both')"
              >
                👩👨 Indian Both
              </button>
              <button
                type="button"
                class="age-pill"
                [class.selected]="speech.voiceMode() === 'female'"
                (click)="speech.setVoiceMode('female')"
              >
                👩 Indian Female
              </button>
              <button
                type="button"
                class="age-pill"
                [class.selected]="speech.voiceMode() === 'male'"
                (click)="speech.setVoiceMode('male')"
              >
                👨 Indian Male
              </button>
            </div>
          </div>

          <button type="submit" class="toy-btn big-start" [disabled]="saving() || !kidName.trim()">
            {{ saving() ? '🚀 Opening Magic World...' : '🎉 Start Playing & Learning!' }}
          </button>
        </form>

        @if (api.profiles().length > 0) {
          <div class="returning">
            <p>Or tap a friend to continue:</p>
            <div class="returning-list">
              @for (p of api.profiles().slice(0, 6); track p.id) {
                <button type="button" class="friend-chip" (click)="quickPick(p)">
                  <span>{{ getAvatarEmoji(p.avatar) }}</span>
                  <strong>{{ p.name }}</strong>
                  <span class="stars">⭐ {{ p.stars }}</span>
                </button>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .welcome-backdrop {
      min-height: calc(100vh - 32px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .welcome-card {
      width: min(740px, 100%);
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 38px;
      padding: clamp(22px, 4vw, 40px);
      border: 3px solid rgba(255, 255, 255, 0.96);
      box-shadow:
        0 28px 64px -16px rgba(46, 36, 108, 0.2),
        inset 0 3px 0 rgba(255, 255, 255, 1);
      text-align: center;
    }
    .welcome-logo-link {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      margin-bottom: 10px;
    }
    .welcome-logo {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      box-shadow: 0 10px 24px rgba(255, 94, 126, 0.28);
    }
    .welcome-brand-title {
      font-weight: 700;
      font-size: 1.05rem;
      color: #be123c;
      background: #fff1f2;
      padding: 4px 14px;
      border-radius: 999px;
      border: 2px solid #fecdd3;
    }
    h1 {
      margin: 0;
      font-size: clamp(1.9rem, 4vw, 2.9rem);
      color: #1e1b4b;
    }
    .lead {
      margin: 8px 0 22px;
      font-size: clamp(1rem, 1.7vw, 1.25rem);
      color: #475569;
    }
    .welcome-form {
      display: flex;
      flex-direction: column;
      gap: 18px;
      text-align: left;
    }
    .field-label {
      display: block;
      font-weight: 700;
      font-size: 1.05rem;
      margin-bottom: 8px;
      color: #312e81;
    }
    .name-input {
      width: 100%;
      padding: 16px 20px;
      border-radius: 22px;
      border: 3px solid #c7d2fe;
      font-size: clamp(1.2rem, 2.2vw, 1.5rem);
      font-weight: 700;
      color: #1e1b4b;
      background: #f8fafc;
      transition: border-color 0.2s;
    }
    .name-input:focus {
      outline: none;
      border-color: #ff5e7e;
      background: #fff;
    }
    .avatar-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
      gap: 10px;
    }
    .avatar-chip {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 12px 8px;
      border-radius: 22px;
      border: 3px solid #e2e8f0;
      background: #fff;
      transition: transform 0.16s, border-color 0.16s, background 0.16s;
    }
    .avatar-chip .emoji {
      font-size: 2.3rem;
      line-height: 1;
    }
    .avatar-chip .av-name {
      font-weight: 700;
      font-size: 0.9rem;
      color: #1e1b4b;
    }
    .avatar-chip.selected {
      border-color: var(--av-bg, #ff5e7e);
      background: color-mix(in srgb, var(--av-bg, #ff5e7e) 18%, white);
      transform: translateY(-4px) scale(1.04);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.1);
    }
    .two-cols {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 16px;
    }
    .age-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .age-pill {
      padding: 10px 16px;
      border-radius: 18px;
      border: 3px solid #e2e8f0;
      background: #fff;
      font-weight: 700;
      font-size: 1rem;
      color: #1e1b4b;
    }
    .age-pill.selected {
      background: #4361ee;
      border-color: #4361ee;
      color: #fff;
    }
    .color-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .color-dot {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.16);
      transition: transform 0.15s;
    }
    .color-dot.selected {
      transform: scale(1.22);
      outline: 3px solid #1e1b4b;
    }
    .big-start {
      width: 100%;
      font-size: clamp(1.15rem, 2vw, 1.4rem);
      padding: 16px 24px;
      margin-top: 6px;
    }
    .returning {
      margin-top: 22px;
      padding-top: 18px;
      border-top: 2px dashed #e2e8f0;
    }
    .returning p {
      margin: 0 0 12px;
      color: #64748b;
      font-weight: 600;
    }
    .returning-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }
    .friend-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 999px;
      border: 2px solid #c7d2fe;
      background: #f8fafc;
      font-size: 1rem;
      color: #1e1b4b;
    }
    .friend-chip .stars {
      background: #fef3c7;
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 700;
    }
  `],
})
export class WelcomeGateComponent {
  @Output() entered = new EventEmitter<KidProfile>();

  readonly api = inject(ApiService);
  readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);

  readonly avatars = AVATAR_OPTIONS;
  readonly favColors = CRAYON_COLORS.slice(0, 6);

  kidName = 'Hardik';
  readonly selectedAvatar = signal('lion');
  readonly selectedColor = signal('#FF3B5C');
  readonly selectedAge = signal(4);
  readonly saving = signal(false);

  pickAvatar(id: string, name: string): void {
    this.selectedAvatar.set(id);
    this.speech.playPop();
    this.speech.speak(`Hi! I am ${name}!`);
  }

  getAvatarEmoji(id: string): string {
    return this.avatars.find((a) => a.id === id)?.emoji || '🌟';
  }

  async submit(): Promise<void> {
    if (!this.kidName.trim() || this.saving()) return;
    this.saving.set(true);
    const prof = await this.api.loginOrCreateProfile(
      this.kidName,
      this.selectedAvatar(),
      this.selectedColor(),
      this.selectedAge(),
    );
    this.saving.set(false);
    this.speech.playSmileWin();
    this.celebration.cheer(`Yay! Welcome ${prof.name}! Let's color, draw & smile! 🌟`, 'super-smile', true);
    this.speech.speak(`Welcome ${prof.name}! Let's play and learn together!`);
    this.entered.emit(prof);
  }

  async quickPick(p: KidProfile): Promise<void> {
    const prof = await this.api.loginOrCreateProfile(p.name, p.avatar, p.favorite_color, p.age);
    this.speech.playSmileWin();
    this.celebration.cheer(`Welcome back ${prof.name}! Ready for fun? 🎉`, 'super-smile', true);
    this.speech.speak(`Welcome back ${prof.name}!`);
    this.entered.emit(prof);
  }
}
