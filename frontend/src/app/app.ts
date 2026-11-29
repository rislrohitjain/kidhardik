import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AVATAR_OPTIONS, KidProfile, SubjectDetail, SubjectSummary } from './models/learning.models';
import { ApiService } from './services/api.service';
import { CelebrationService } from './services/celebration.service';
import { SpeechService } from './services/speech.service';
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
  readonly show3DShowcase = signal(false);
  readonly tvMode = signal(false);
  readonly presetGuide = signal<string | null>(null);
  readonly presetTab = signal<'fill' | 'draw' | '3d' | null>(null);

  async ngOnInit(): Promise<void> {
    await this.api.loadInitialData();
    const prof = this.api.profile();
    if (prof) {
      this.celebration.say(`Hi ${prof.name}! Pick a fun subject or color in 3D! 🌟`, 'happy');
    }
    if (typeof window !== 'undefined' && window.innerWidth >= 1800) {
      this.setTvMode(true);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      if (this.showGallery()) {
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

  async openSubject(s: SubjectSummary, guide: string | null = null, tab: 'fill' | 'draw' | '3d' | null = null): Promise<void> {
    this.speech.playPop();
    this.presetGuide.set(guide);
    this.presetTab.set(tab);
    const detail = await this.api.getSubjectDetail(s.id);
    if (detail) {
      this.activeSubject.set(detail);
      this.show3DShowcase.set(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async openDrawingQuick(tab: 'fill' | 'draw' | '3d' = 'fill', guide: string | null = null): Promise<void> {
    const drawing = this.api.subjects().find((s) => s.id === 'drawing');
    if (drawing) {
      await this.openSubject(drawing, guide, tab);
    }
  }

  goHome(event?: Event): void {
    event?.preventDefault();
    this.activeSubject.set(null);
    this.presetGuide.set(null);
    this.presetTab.set(null);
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
