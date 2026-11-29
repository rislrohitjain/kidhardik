import { Component, Input, OnChanges, OnDestroy, SimpleChanges, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';

export interface PoemEntry {
  id: string;
  lang: 'en' | 'hi';
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  gradient: string;
  lines: string[];
}

export const TOP_10_POEMS: PoemEntry[] = [
  // 5 Top English Poems
  {
    id: 'twinkle',
    lang: 'en',
    title: 'Twinkle, Twinkle, Little Star',
    subtitle: 'English Rhyme #1',
    emoji: '⭐',
    color: '#FFB703',
    gradient: 'linear-gradient(135deg, #FFB703 0%, #FB5607 100%)',
    lines: [
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
      'Up above the world so high,',
      'Like a diamond in the sky.',
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
    ],
  },
  {
    id: 'johny',
    lang: 'en',
    title: 'Johny, Johny, Yes Papa!',
    subtitle: 'English Rhyme #2',
    emoji: '🍬',
    color: '#FF5E7E',
    gradient: 'linear-gradient(135deg, #FF5E7E 0%, #FF9966 100%)',
    lines: [
      'Johny, Johny!',
      'Yes, Papa?',
      'Eating sugar?',
      'No, Papa!',
      'Telling lies?',
      'No, Papa!',
      'Open your mouth!',
      'Ha, ha, ha! 😄',
    ],
  },
  {
    id: 'baa',
    lang: 'en',
    title: 'Baa, Baa, Black Sheep',
    subtitle: 'English Rhyme #3',
    emoji: '🐑',
    color: '#4361EE',
    gradient: 'linear-gradient(135deg, #4361EE 0%, #4CC9F0 100%)',
    lines: [
      'Baa, baa, black sheep, have you any wool?',
      'Yes sir, yes sir, three bags full!',
      'One for the master, and one for the dame,',
      'And one for the little boy who lives down the lane!',
    ],
  },
  {
    id: 'humpty',
    lang: 'en',
    title: 'Humpty Dumpty',
    subtitle: 'English Rhyme #4',
    emoji: '🥚',
    color: '#F77F00',
    gradient: 'linear-gradient(135deg, #F77F00 0%, #FFD166 100%)',
    lines: [
      'Humpty Dumpty sat on a wall,',
      'Humpty Dumpty had a great fall!',
      "All the king's horses and all the king's men,",
      "Couldn't put Humpty together again!",
    ],
  },
  {
    id: 'rain',
    lang: 'en',
    title: 'Rain, Rain, Go Away',
    subtitle: 'English Rhyme #5',
    emoji: '🌧️',
    color: '#00BBF9',
    gradient: 'linear-gradient(135deg, #00BBF9 0%, #4361EE 100%)',
    lines: [
      'Rain, rain, go away,',
      'Come again another day!',
      'Little children want to play,',
      'Rain, rain, go away!',
    ],
  },

  // 5 Top Hindi Poems
  {
    id: 'machhli',
    lang: 'hi',
    title: 'मछली जल की रानी है',
    subtitle: 'Hindi Poem #1 (Machhli Jal Ki Rani Hai)',
    emoji: '🐟',
    color: '#06D6A0',
    gradient: 'linear-gradient(135deg, #06D6A0 0%, #00BBF9 100%)',
    lines: [
      'मछली जल की रानी है,',
      'जीवन उसका पानी है।',
      'हाथ लगाओ तो डर जाएगी,',
      'बाहर निकालो तो मर जाएगी।',
      'पानी में डालो तो तैर जाएगी!',
    ],
  },
  {
    id: 'chanda',
    lang: 'hi',
    title: 'चंदा मामा दूर के',
    subtitle: 'Hindi Poem #2 (Chanda Mama Door Ke)',
    emoji: '🌙',
    color: '#8338EC',
    gradient: 'linear-gradient(135deg, #8338EC 0%, #4361EE 100%)',
    lines: [
      'चंदा मामा दूर के,',
      'पुए पकाएं बूर के।',
      'आप खाएं थाली में,',
      'मुन्ने को दें प्याली में।',
      'प्याली गई टूट, मुन्ना गया रूठ!',
      'लाएंगे नई प्यालियां, बजा बजा के तालियां!',
    ],
  },
  {
    id: 'titli',
    lang: 'hi',
    title: 'तितली उड़ी बस में चढ़ी',
    subtitle: 'Hindi Poem #3 (Titli Udi)',
    emoji: '🦋',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #9B5DE5 100%)',
    lines: [
      'तितली उड़ी, उड़ ना सकी,',
      'बस में चढ़ी, सीट ना मिली।',
      'सीट ना मिली तो रोने लगी,',
      'ड्राइवर ने बोला आजा मेरे पास,',
      'तितली बोली हट बदमाश!',
    ],
  },
  {
    id: 'lalaji',
    lang: 'hi',
    title: 'लाला जी ने केला खाया',
    subtitle: 'Hindi Poem #4 (Lala Ji Ne Kela Khaya)',
    emoji: '🍌',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #FF5E7E 100%)',
    lines: [
      'लाला जी ने केला खाया,',
      'केला खा कर मुँह पिचकाया।',
      'मुँह पिचका कर तोंद फुलाई,',
      'पैर के नीचे छिलका आया,',
      'लाला जी गिरे धड़ाम, हाय राम हाय राम!',
    ],
  },
  {
    id: 'morni',
    lang: 'hi',
    title: 'नानी तेरी मोरनी को मोर ले गए',
    subtitle: 'Hindi Poem #5 (Nani Teri Morni)',
    emoji: '🦚',
    color: '#2EC4B6',
    gradient: 'linear-gradient(135deg, #2EC4B6 0%, #10B981 100%)',
    lines: [
      'नानी तेरी मोरनी को मोर ले गए,',
      'बाकी जो बचा था काले चोर ले गए।',
      'खाके पीके मोटे होके, चोर बैठे रेल में,',
      'चोरों वाला डब्बा कट के पहुँचा सीधे जेल में!',
      'अच्छी नानी प्यारी नानी, रूसा रूसी छोड़ दे,',
      'जल्दी से एक पैसा दे दे, तू कंजूसी छोड़ दे!',
    ],
  },
];

@Component({
  selector: 'app-poems-studio',
  standalone: true,
  template: `
    <div class="poems-wrap animate-pop">
      <div class="lang-tabs">
        <button type="button" class="tab-pill" [class.active]="langFilter() === 'all'" (click)="setLang('all')">
          🌟 All Top 10 Poems
        </button>
        <button type="button" class="tab-pill" [class.active]="langFilter() === 'en'" (click)="setLang('en')">
          🎵 5 English Poems
        </button>
        <button type="button" class="tab-pill" [class.active]="langFilter() === 'hi'" (click)="setLang('hi')">
          🪷 5 Hindi Poems (हिन्दी)
        </button>
      </div>

      <div class="share-bar">
        <span class="share-label">🔗 Poem Link:</span>
        <input
          type="text"
          class="share-url-input"
          [value]="shareUrl()"
          readonly
          aria-label="Shareable Poem URL"
          (click)="copyPoemLink()"
        />
        <button type="button" class="share-btn copy" (click)="copyPoemLink()">
          {{ copied() ? '✅ Copied!' : '📋 Copy Link' }}
        </button>
        <button type="button" class="share-btn send" (click)="sharePoemLink()">
          📤 Share
        </button>
      </div>

      <div class="poems-layout">
        <div class="poem-list">
          @for (p of visiblePoems(); track p.id) {
            <button
              type="button"
              class="poem-item"
              [class.active]="activePoem().id === p.id"
              [style.--p-color]="p.color"
              (click)="selectPoem(p)"
            >
              <span class="p-emoji">{{ p.emoji }}</span>
              <div class="p-meta">
                <strong>{{ p.title }}</strong>
                <small>{{ p.lang === 'hi' ? '🇮🇳 Hindi' : '🇬🇧 English' }}</small>
              </div>
            </button>
          }
        </div>

        <div class="poem-stage" [style.background]="activePoem().gradient">
          <div class="stage-head">
            <div class="hero-emoji animate-float">{{ activePoem().emoji }}</div>
            <div>
              <span class="lang-chip">{{ activePoem().subtitle }}</span>
              <h2>{{ activePoem().title }}</h2>
            </div>
          </div>

          <div class="lyrics-card">
            @for (line of activePoem().lines; track $index) {
              <p
                class="lyric-line"
                [class.speaking]="activeLine() === $index"
                (click)="speakSingleLine(line, $index)"
              >
                {{ line }}
              </p>
            }
          </div>

          <div class="stage-actions">
            <button type="button" class="toy-btn gold" (click)="playFullPoem()">
              {{ playing() ? '🔁 Sing Again!' : '🔊 Sing Poem!' }}
            </button>
            @if (playing()) {
              <button type="button" class="toy-btn blue" (click)="stopPoem()">⏹️ Stop</button>
            }
            <button type="button" class="toy-btn green" (click)="rewardPoem()">⭐ I Sang It! (+2)</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .poems-wrap {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .lang-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
    }
    .tab-pill {
      padding: 12px 20px;
      border-radius: 999px;
      border: 3px solid #fff;
      background: rgba(255, 255, 255, 0.88);
      font-weight: 700;
      font-size: 1rem;
      color: #1e1b4b;
      box-shadow: 0 6px 14px rgba(30, 27, 75, 0.1);
    }
    .tab-pill.active {
      background: linear-gradient(135deg, #7c3aed, #ec4899);
      color: #fff;
    }
    .share-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.92);
      border: 3px solid #fff;
      border-radius: 22px;
      padding: 8px 14px;
      box-shadow: 0 8px 20px rgba(49, 46, 129, 0.08);
    }
    .share-label {
      font-weight: 700;
      color: #5b21b6;
      white-space: nowrap;
    }
    .share-url-input {
      flex: 1;
      min-width: 180px;
      padding: 8px 12px;
      border-radius: 14px;
      border: 2px solid #e9d5ff;
      background: #f8fafc;
      color: #1e1b4b;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .share-btn {
      border: none;
      border-radius: 999px;
      padding: 8px 14px;
      font-weight: 700;
      font-size: 0.9rem;
      color: #fff;
      white-space: nowrap;
    }
    .share-btn.copy { background: #7c3aed; }
    .share-btn.send { background: linear-gradient(135deg, #10b981, #06d6a0); color: #064e3b; }

    .poems-layout {
      display: grid;
      grid-template-columns: minmax(220px, 300px) 1fr;
      gap: 18px;
      align-items: start;
    }
    @media (max-width: 860px) {
      .poems-layout {
        grid-template-columns: 1fr;
      }
    }
    .poem-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    @media (max-width: 860px) {
      .poem-list {
        flex-direction: row;
        overflow-x: auto;
        padding-bottom: 6px;
      }
    }
    .poem-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 14px;
      border-radius: 20px;
      border: 3px solid #fff;
      background: rgba(255, 255, 255, 0.9);
      text-align: left;
      color: #1e1b4b;
      white-space: nowrap;
    }
    .poem-item.active {
      background: var(--p-color, #7c3aed);
      color: #fff;
      box-shadow: 0 8px 18px rgba(30, 27, 75, 0.16);
    }
    .p-emoji {
      font-size: 1.7rem;
    }
    .p-meta strong {
      display: block;
      font-size: 0.96rem;
    }
    .p-meta small {
      opacity: 0.85;
      font-size: 0.78rem;
    }
    .poem-stage {
      border-radius: 32px;
      padding: clamp(20px, 3vw, 32px);
      border: 4px solid #fff;
      color: #fff;
      box-shadow: 0 18px 36px rgba(30, 27, 75, 0.18);
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .stage-head {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .hero-emoji {
      font-size: clamp(3rem, 6vw, 4.5rem);
      line-height: 1;
      background: rgba(255, 255, 255, 0.24);
      padding: 14px;
      border-radius: 26px;
    }
    .lang-chip {
      display: inline-block;
      background: rgba(255, 255, 255, 0.26);
      padding: 4px 12px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 0.85rem;
    }
    .stage-head h2 {
      margin: 6px 0 0;
      font-size: clamp(1.4rem, 2.8vw, 2.2rem);
    }
    .lyrics-card {
      background: rgba(255, 255, 255, 0.95);
      color: #1e1b4b;
      border-radius: 26px;
      padding: clamp(16px, 2.5vw, 26px);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .lyric-line {
      margin: 0;
      padding: 8px 14px;
      border-radius: 14px;
      font-size: clamp(1.1rem, 2vw, 1.4rem);
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s, transform 0.2s;
    }
    .lyric-line:hover {
      background: #f1f5f9;
    }
    .lyric-line.speaking {
      background: #fef3c7;
      color: #92400e;
      transform: scale(1.02);
    }
    .stage-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
  `],
})
export class PoemsStudioComponent implements OnChanges, OnDestroy {
  @Input() presetLang: 'all' | 'en' | 'hi' | null = null;
  @Input() presetPoemId: string | null = null;

  private readonly router = inject(Router);
  private readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);
  private readonly api = inject(ApiService);

  readonly allPoems = TOP_10_POEMS;
  readonly langFilter = signal<'all' | 'en' | 'hi'>('all');
  readonly activePoem = signal<PoemEntry>(TOP_10_POEMS[0]);
  readonly activeLine = signal<number>(-1);
  readonly playing = signal(false);
  readonly copied = signal(false);

  readonly visiblePoems = computed(() => {
    const f = this.langFilter();
    return f === 'all' ? this.allPoems : this.allPoems.filter((p) => p.lang === f);
  });

  readonly shareUrl = computed(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kidhardik.vercel.app';
    const params = new URLSearchParams();
    params.set('lang', this.langFilter());
    params.set('poem', this.activePoem().id);
    return `${origin}/poems?${params.toString()}`;
  });

  private lineTimer: ReturnType<typeof setInterval> | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['presetLang'] && this.presetLang) {
      this.langFilter.set(this.presetLang);
    }
    if (changes['presetPoemId'] && this.presetPoemId) {
      const found = this.allPoems.find((p) => p.id === this.presetPoemId);
      if (found) this.activePoem.set(found);
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  setLang(lang: 'all' | 'en' | 'hi'): void {
    this.langFilter.set(lang);
    const list = this.visiblePoems();
    if (list.length > 0 && !list.some((p) => p.id === this.activePoem().id)) {
      this.activePoem.set(list[0]);
    }
    this.syncRoute();
    this.speech.playPop();
  }

  selectPoem(p: PoemEntry): void {
    this.stopPoem();
    this.activePoem.set(p);
    this.syncRoute();
    this.playFullPoem();
  }

  speakSingleLine(line: string, idx: number): void {
    this.clearTimer();
    this.playing.set(false);
    this.activeLine.set(idx);
    this.speech.speak(line, this.activePoem().lang);
  }

  playFullPoem(): void {
    this.stopPoem();
    const poem = this.activePoem();
    this.playing.set(true);
    this.activeLine.set(0);
    this.speech.speak(`${poem.title}. ${poem.lines.join(' ')}`, poem.lang);

    let idx = 0;
    this.lineTimer = setInterval(() => {
      idx++;
      if (idx >= poem.lines.length) {
        this.clearTimer();
        this.playing.set(false);
        this.activeLine.set(-1);
        return;
      }
      this.activeLine.set(idx);
    }, 2300);
  }

  stopPoem(): void {
    this.clearTimer();
    this.playing.set(false);
    this.activeLine.set(-1);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  rewardPoem(): void {
    this.speech.playSmileWin();
    this.celebration.cheer(`Bravo! Awesome singing "${this.activePoem().title}"! +2 Stars! 🎵⭐`, 'super-smile', true);
    this.api.awardStars('poems', this.activePoem().id, 'poem-sing', 2);
  }

  async copyPoemLink(): Promise<void> {
    const url = this.shareUrl();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      this.copied.set(true);
      this.speech.playColorFill();
      this.celebration.say('Poem link copied! Share with friends! 🎵🔗', 'super-smile');
      this.speech.speak('Poem link copied! Now you can share it!');
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      this.copied.set(false);
    }
  }

  async sharePoemLink(): Promise<void> {
    const url = this.shareUrl();
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: `${this.activePoem().title} — KidHardik Poems`,
          text: `Sing "${this.activePoem().title}" on KidHardik!`,
          url,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    await this.copyPoemLink();
  }

  private syncRoute(): void {
    this.router.navigate(['/poems'], {
      queryParams: { lang: this.langFilter(), poem: this.activePoem().id },
      replaceUrl: true,
    });
  }

  private clearTimer(): void {
    if (this.lineTimer) {
      clearInterval(this.lineTimer);
      this.lineTimer = null;
    }
  }
}
