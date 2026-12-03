import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AVATAR_OPTIONS, KidProfile, SubjectDetail, SubjectSummary } from './models/learning.models';
import { ApiService } from './services/api.service';
import { CelebrationService } from './services/celebration.service';
import { SpeechService } from './services/speech.service';
import { AskWordModalComponent } from './components/ask-word-modal.component';
import { GalleryModalComponent } from './components/gallery-modal.component';
import { MascotBuddyComponent } from './components/mascot-buddy.component';
import { SubjectPlaygroundComponent } from './components/subject-playground.component';
import { ThreeWorldComponent } from './components/three-world.component';
import { WelcomeGateComponent } from './components/welcome-gate.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    WelcomeGateComponent,
    MascotBuddyComponent,
    SubjectPlaygroundComponent,
    ThreeWorldComponent,
    GalleryModalComponent,
    AskWordModalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly router = inject(Router);
  readonly api = inject(ApiService);
  readonly speech = inject(SpeechService);
  readonly celebration = inject(CelebrationService);

  readonly activeSubject = signal<SubjectDetail | null>(null);
  readonly showGallery = signal(false);
  readonly showAskWord = signal(false);
  readonly show3DShowcase = signal(false);
  readonly showParentFooter = signal(false);
  readonly tvMode = signal(false);
  readonly categoryGroup = signal<'all' | 'creative' | 'study' | 'nature' | 'daily'>('all');
  readonly presetGuide = signal<string | null>(null);
  readonly presetTab = signal<'fill' | 'draw' | '3d' | null>(null);
  readonly presetTpl = signal<string | null>(null);
  readonly presetPoemLang = signal<'all' | 'en' | 'hi' | null>(null);
  readonly presetPoemId = signal<string | null>(null);

  readonly filteredSubjects = computed(() => {
    const all = this.api.subjects();
    const g = this.categoryGroup();
    if (g === 'all') return all;
    const groups: Record<string, Set<string>> = {
      creative: new Set(['drawing', 'poems', 'colors', 'music']),
      study: new Set(['english', 'hindi', 'maths', 'school', 'months']),
      nature: new Set(['animals', 'birds', 'fruits', 'vegetables', 'weather', 'places']),
      daily: new Set(['family', 'body', 'vehicles', 'actions', 'household']),
    };
    const set = groups[g];
    return set ? all.filter((s) => set.has(s.id)) : all;
  });

  async ngOnInit(): Promise<void> {
    await this.api.loadInitialData();

    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path === '/drawing' || path === '/draw') {
        if (!this.api.profile()) {
          await this.api.loginOrCreateProfile('Little Artist', 'unicorn', '#FF3B5C', 4);
        }
        const params = new URLSearchParams(window.location.search);
        const modeParam = params.get('mode');
        const mode: 'fill' | 'draw' | '3d' =
          modeParam === 'draw' || modeParam === '3d' || modeParam === 'fill' ? modeParam : 'fill';
        const guide = params.get('guide');
        const tpl = params.get('tpl');
        await this.openDrawingQuick(mode, guide, tpl, false);
      } else if (path === '/poems' || path === '/rhymes') {
        if (!this.api.profile()) {
          await this.api.loginOrCreateProfile('Little Singer', 'bunny', '#7C3AED', 4);
        }
        const params = new URLSearchParams(window.location.search);
        const langParam = params.get('lang');
        const lang: 'all' | 'en' | 'hi' =
          langParam === 'en' || langParam === 'hi' || langParam === 'all' ? langParam : 'all';
        const poemId = params.get('poem');
        await this.openPoemsQuick(lang, poemId, false);
      }
      if (window.innerWidth >= 1800) {
        this.setTvMode(true);
      }
    }

    const prof = this.api.profile();
    if (prof && !this.activeSubject()) {
      this.celebration.say(`Hi ${prof.name}! Pick a fun subject or color in 3D! 🌟`, 'happy');
    }
  }

  @HostListener('window:contextmenu', ['$event'])
  onContextMenu(e: MouseEvent): void {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
      return;
    }
    e.preventDefault();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      if (this.showAskWord()) {
        this.showAskWord.set(false);
      } else if (this.showGallery()) {
        this.showGallery.set(false);
      } else if (this.activeSubject()) {
        this.goHome();
      }
    }
  }

  getAvatarEmoji(id: string): string {
    return AVATAR_OPTIONS.find((a) => a.id === id)?.emoji || '🌟';
  }

  onProfileEntered(prof: KidProfile): void {
    this.activeSubject.set(null);
    this.celebration.cheer(`Yay ${prof.name}! Let's learn, color & smile! 🎨🌟`, 'super-smile', true);
  }

  async openSubject(
    s: SubjectSummary,
    guide: string | null = null,
    tab: 'fill' | 'draw' | '3d' | null = null,
    tpl: string | null = null,
    updateUrl = true,
  ): Promise<void> {
    this.speech.playPop();
    this.presetGuide.set(guide);
    this.presetTab.set(tab);
    this.presetTpl.set(tpl);
    const detail = await this.api.getSubjectDetail(s.id);
    if (detail) {
      this.activeSubject.set(detail);
      this.show3DShowcase.set(false);
      if (updateUrl && s.id === 'drawing') {
        const queryParams: Record<string, string> = { mode: tab || 'fill' };
        if (guide) queryParams['guide'] = guide;
        if (tpl) queryParams['tpl'] = tpl;
        this.router.navigate(['/drawing'], { queryParams });
      } else if (updateUrl && s.id === 'poems') {
        const queryParams: Record<string, string> = {
          lang: this.presetPoemLang() || 'all',
          poem: this.presetPoemId() || 'twinkle',
        };
        this.router.navigate(['/poems'], { queryParams });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async openDrawingQuick(
    tab: 'fill' | 'draw' | '3d' = 'fill',
    guide: string | null = null,
    tpl: string | null = null,
    updateUrl = true,
  ): Promise<void> {
    const drawing = this.api.subjects().find((s) => s.id === 'drawing');
    if (drawing) {
      await this.openSubject(drawing, guide, tab, tpl, updateUrl);
    }
  }

  async openPoemsQuick(
    lang: 'all' | 'en' | 'hi' = 'all',
    poemId: string | null = 'twinkle',
    updateUrl = true,
  ): Promise<void> {
    this.presetPoemLang.set(lang);
    this.presetPoemId.set(poemId);
    const poems = this.api.subjects().find((s) => s.id === 'poems');
    if (poems) {
      await this.openSubject(poems, null, null, null, updateUrl);
    }
  }

  goHome(event?: Event): void {
    event?.preventDefault();
    this.activeSubject.set(null);
    this.presetGuide.set(null);
    this.presetTab.set(null);
    this.presetTpl.set(null);
    this.presetPoemLang.set(null);
    this.presetPoemId.set(null);
    this.router.navigateByUrl('/');
    this.speech.playPop();
  }

  toggleTvMode(): void {
    this.setTvMode(!this.tvMode());
  }

  private setTvMode(enabled: boolean): void {
    this.tvMode.set(enabled);
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('tv-mode', enabled);
    }
  }

  switchKid(): void {
    this.activeSubject.set(null);
    this.api.logoutProfile();
  }
}
