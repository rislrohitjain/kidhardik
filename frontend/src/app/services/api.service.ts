import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { catchError, firstValueFrom, of } from 'rxjs';
import { FALLBACK_DAYS, FALLBACK_SUBJECTS } from '../models/fallback-curriculum';
import {
  Artwork,
  DayItem,
  KidProfile,
  LearningItem,
  SubjectDetail,
  SubjectSummary,
} from '../models/learning.models';

export interface LookupItem extends LearningItem {
  subject_id: string;
  subject_title: string;
}

export interface LookupResult {
  query: string;
  items: LookupItem[];
  artworks: Artwork[];
}

const ARTWORKS_KEY = 'kidhardik_local_artworks';
const PROFILES_KEY = 'kidhardik_local_profiles';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  readonly profile = signal<KidProfile | null>(null);
  readonly profiles = signal<KidProfile[]>([]);
  readonly subjects = signal<SubjectSummary[]>([]);
  readonly days = signal<DayItem[]>([]);
  readonly artworks = signal<Artwork[]>([]);
  readonly supportPhone = signal<string>('8998946919241');
  readonly dbEngine = signal<string>('postgres');
  readonly isLocal = signal<boolean>(
    typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'),
  );

  constructor() {
    this.restoreLocalProfile();
  }

  private restoreLocalProfile(): void {
    try {
      const raw = localStorage.getItem('kidhardik_active_profile');
      if (raw) {
        this.profile.set(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }

  private persistLocalProfile(p: KidProfile | null): void {
    this.profile.set(p);
    try {
      if (p) {
        localStorage.setItem('kidhardik_active_profile', JSON.stringify(p));
        const existing = this.readLocalList<KidProfile>(PROFILES_KEY);
        const idx = existing.findIndex((x) => x.name.toLowerCase() === p.name.toLowerCase());
        if (idx >= 0) {
          existing[idx] = p;
        } else {
          existing.unshift(p);
        }
        localStorage.setItem(PROFILES_KEY, JSON.stringify(existing.slice(0, 12)));
      } else {
        localStorage.removeItem('kidhardik_active_profile');
      }
    } catch {
      // ignore
    }
  }

  private readLocalList<T>(key: string): T[] {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T[]) : [];
    } catch {
      return [];
    }
  }

  async loadInitialData(): Promise<void> {
    const fallbackSummaries: SubjectSummary[] = FALLBACK_SUBJECTS.map(({ items: _items, ...rest }) => rest);

    const [subjects, days, profiles, cfg] = await Promise.all([
      firstValueFrom(this.http.get<SubjectSummary[]>('/api/subjects').pipe(catchError(() => of(fallbackSummaries)))),
      firstValueFrom(this.http.get<DayItem[]>('/api/days').pipe(catchError(() => of(FALLBACK_DAYS)))),
      firstValueFrom(
        this.http.get<KidProfile[]>('/api/profiles').pipe(catchError(() => of(this.readLocalList<KidProfile>(PROFILES_KEY)))),
      ),
      firstValueFrom(
        this.http
          .get<{ support_phone: string; database?: { engine: string } }>('/api/config')
          .pipe(
            catchError(() =>
              of<{ support_phone: string; database?: { engine: string } }>({
                support_phone: '8998946919241',
                database: { engine: 'browser-local' },
              }),
            ),
          ),
      ),
    ]);

    this.subjects.set(subjects.length ? subjects : fallbackSummaries);
    this.days.set(days.length ? days : FALLBACK_DAYS);
    this.profiles.set(profiles.length ? profiles : this.readLocalList<KidProfile>(PROFILES_KEY));
    if (cfg.support_phone) this.supportPhone.set(cfg.support_phone);
    if (cfg.database?.engine) this.dbEngine.set(cfg.database.engine);

    const active = this.profile();
    if (active) {
      const fresh = profiles.find((x) => x.id === active.id || x.name.toLowerCase() === active.name.toLowerCase());
      if (fresh) this.persistLocalProfile(fresh);
    }
  }

  async loginOrCreateProfile(name: string, avatar: string, favoriteColor: string, age: number): Promise<KidProfile> {
    const fallback: KidProfile = {
      id: Date.now(),
      name: name.trim(),
      avatar,
      favorite_color: favoriteColor,
      age,
      stars: 5,
      smilies: 3,
    };

    const created = await firstValueFrom(
      this.http
        .post<KidProfile>('/api/profiles', {
          name: name.trim(),
          avatar,
          favorite_color: favoriteColor,
          age,
        })
        .pipe(catchError(() => of(fallback))),
    );

    this.persistLocalProfile(created);
    await this.refreshProfiles();
    return created;
  }

  async refreshProfiles(): Promise<void> {
    const list = await firstValueFrom(
      this.http.get<KidProfile[]>('/api/profiles').pipe(catchError(() => of(this.readLocalList<KidProfile>(PROFILES_KEY)))),
    );
    if (list.length) this.profiles.set(list);
  }

  logoutProfile(): void {
    this.persistLocalProfile(null);
  }

  async getSubjectDetail(id: string): Promise<SubjectDetail | null> {
    const localFallback = FALLBACK_SUBJECTS.find((s) => s.id === id) || null;
    return firstValueFrom(
      this.http.get<SubjectDetail>(`/api/subjects/${id}`).pipe(catchError(() => of(localFallback))),
    );
  }

  async awardStars(subject: string, itemId: string, activityType: string, stars = 1): Promise<void> {
    const p = this.profile();
    if (!p) return;

    this.persistLocalProfile({ ...p, stars: p.stars + stars, smilies: p.smilies + 1 });

    const updated = await firstValueFrom(
      this.http
        .post<KidProfile>('/api/progress', {
          profile_id: p.id,
          subject,
          item_id: itemId,
          activity_type: activityType,
          stars_earned: stars,
        })
        .pipe(catchError(() => of(null))),
    );
    if (updated) this.persistLocalProfile(updated);
  }

  async loadArtworks(): Promise<void> {
    const localList = this.readLocalList<Artwork>(ARTWORKS_KEY);
    const list = await firstValueFrom(
      this.http.get<Artwork[]>('/api/artworks').pipe(catchError(() => of(localList))),
    );
    this.artworks.set(list.length ? list : localList);
  }

  async saveArtwork(title: string, subject: string, mode: string, imageData: string): Promise<Artwork | null> {
    const p = this.profile();
    if (!p) return null;

    const localArt: Artwork = {
      id: Date.now(),
      profile_id: p.id,
      kid_name: p.name,
      kid_avatar: p.avatar,
      title,
      subject,
      mode,
      image_data: imageData,
      created_at: new Date().toISOString(),
    };

    const saved = await firstValueFrom(
      this.http
        .post<Artwork>('/api/artworks', {
          profile_id: p.id,
          title,
          subject,
          mode,
          image_data: imageData,
        })
        .pipe(catchError(() => of(null))),
    );

    if (saved) {
      this.persistLocalProfile({ ...p, stars: p.stars + 3, smilies: p.smilies + 2 });
      await this.loadArtworks();
      return saved;
    }

    // Save locally on static Vercel deployment
    const next = [localArt, ...this.readLocalList<Artwork>(ARTWORKS_KEY)].slice(0, 20);
    try {
      localStorage.setItem(ARTWORKS_KEY, JSON.stringify(next));
    } catch {
      // ignore quota
    }
    this.artworks.set(next);
    this.persistLocalProfile({ ...p, stars: p.stars + 3, smilies: p.smilies + 2 });
    return localArt;
  }

  async askBuddy(subject: string, topic: string): Promise<string> {
    const kidName = this.profile()?.name || 'Hardik';
    const res = await firstValueFrom(
      this.http
        .post<{ reply: string }>('/api/buddy-chat', {
          kid_name: kidName,
          subject,
          topic,
        })
        .pipe(
          catchError(() =>
            of({ reply: `Yay ${kidName}! ${topic} is super fun! Keep smiling and learning! 🌟` }),
          ),
        ),
    );
    return res.reply;
  }

  async lookupWord(query: string): Promise<LookupResult> {
    const clean = query.trim();
    if (!clean) return { query: '', items: [], artworks: [] };

    const localFallback = (): LookupResult => {
      const needle = clean.toLowerCase();
      const scored: { score: number; item: LookupItem }[] = [];

      for (const subj of FALLBACK_SUBJECTS) {
        for (const item of subj.items) {
          const label = (item.label || '').toLowerCase();
          const word = (item.word || '').toLowerCase();
          const hindi = (item.hindi || '').toLowerCase();
          const english = (item.english || '').toLowerCase();
          const fact = (item.fact || '').toLowerCase();
          let score = 0;
          if (needle === label || needle === word) score = 100;
          else if (label.startsWith(needle) || word.startsWith(needle)) score = 70;
          else if (needle && (label.includes(needle) || word.includes(needle) || hindi.includes(needle) || english.includes(needle))) score = 45;
          else if (fact.includes(needle)) score = 20;
          if (score > 0) {
            scored.push({
              score,
              item: { ...item, subject_id: subj.id, subject_title: subj.title },
            });
          }
        }
      }

      for (const d of FALLBACK_DAYS) {
        if (d.label.toLowerCase().includes(needle) || d.hindi.toLowerCase().includes(needle)) {
          scored.push({
            score: d.label.toLowerCase() === needle ? 85 : 50,
            item: {
              ...d,
              motion: 'bounce',
              sfx: 'sparkle',
              speak: `Happy ${d.label}! In Hindi we say ${d.hindi}!`,
              subject_id: 'months',
              subject_title: 'Months & Days',
            },
          });
        }
      }

      scored.sort((a, b) => b.score - a.score);
      const localArts = this.readLocalList<Artwork>(ARTWORKS_KEY).filter(
        (a) => a.title.toLowerCase().includes(needle) || a.subject.toLowerCase().includes(needle),
      );
      return {
        query: clean,
        items: scored.slice(0, 12).map((x) => x.item),
        artworks: localArts.slice(0, 8),
      };
    };

    const apiRes = await firstValueFrom(
      this.http
        .get<LookupResult>(`/api/lookup?q=${encodeURIComponent(clean)}`)
        .pipe(catchError(() => of(null))),
    );
    if (apiRes && (apiRes.items.length > 0 || apiRes.artworks.length > 0)) {
      return apiRes;
    }
    const fallback = localFallback();
    if (apiRes && fallback.items.length === 0 && fallback.artworks.length === 0) {
      return apiRes;
    }
    return fallback;
  }
}
