import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { AVATAR_OPTIONS } from '../models/learning.models';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-gallery-modal',
  standalone: true,
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-card animate-pop" (click)="$event.stopPropagation()">
        <div class="modal-head">
          <h2>🖼️ Kids Art Gallery &amp; Parent Hub</h2>
          <button type="button" class="close-btn" (click)="close.emit()">✖️</button>
        </div>

        <div class="parent-strip">
          @if (api.isLocal()) {
            <div>
              <strong>📺 Big Screen TV Showcase:</strong>
              <a href="http://localhost:5008" target="_blank" rel="noopener">Open Port 5008 TV Wall ↗</a>
            </div>
            <div>
              <strong>🗄️ Database:</strong> {{ api.dbEngine() }} (kidhardik) &bull;
              <strong>📞 Support:</strong> {{ api.supportPhone() }}
            </div>
          } @else {
            <div><strong>🎨 KidHardik Magic Art Gallery</strong></div>
            <div><strong>📞 Support:</strong> {{ api.supportPhone() }}</div>
          }
        </div>

        @if (api.artworks().length === 0) {
          <div class="empty-art">
            🎨 No saved drawings yet! Go to <strong>Drawing &amp; 3D Colors</strong> and tap <strong>Save</strong>!
          </div>
        } @else {
          <div class="art-grid">
            @for (art of api.artworks(); track art.id) {
              <div class="art-card">
                <img [src]="art.image_data" [alt]="art.title" />
                <div class="art-info">
                  <span class="mode-tag">{{ art.mode }}</span>
                  <h4>{{ art.title }}</h4>
                  <p>{{ getEmoji(art.kid_avatar) }} {{ art.kid_name }}</p>
                </div>
              </div>
            }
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
      z-index: 90;
    }
    .modal-card {
      width: min(960px, 100%);
      max-height: 88vh;
      overflow-y: auto;
      background: #fff;
      border-radius: 32px;
      padding: 24px;
      box-shadow: 0 28px 64px rgba(0, 0, 0, 0.35);
    }
    .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }
    .modal-head h2 {
      margin: 0;
    }
    .close-btn {
      border: none;
      background: #f1f5f9;
      border-radius: 50%;
      width: 44px;
      height: 44px;
      font-size: 1.15rem;
    }
    .parent-strip {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
      background: #eff6ff;
      border: 2px solid #bfdbfe;
      border-radius: 18px;
      padding: 12px 16px;
      margin-bottom: 18px;
      font-size: 0.95rem;
    }
    .parent-strip a {
      color: #1d4ed8;
      font-weight: 700;
      margin-left: 6px;
    }
    .empty-art {
      text-align: center;
      padding: 40px 20px;
      border: 3px dashed #cbd5e1;
      border-radius: 24px;
      font-size: 1.15rem;
      color: #475569;
    }
    .art-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 16px;
    }
    .art-card {
      border: 2px solid #e2e8f0;
      border-radius: 22px;
      overflow: hidden;
      background: #f8fafc;
    }
    .art-card img {
      width: 100%;
      height: 170px;
      object-fit: contain;
      background: #fff;
      padding: 8px;
    }
    .art-info {
      padding: 12px;
    }
    .art-info h4 {
      margin: 6px 0 2px;
    }
    .art-info p {
      margin: 0;
      color: #64748b;
      font-size: 0.9rem;
    }
    .mode-tag {
      display: inline-block;
      background: #ede9fe;
      color: #5b21b6;
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }
  `],
})
export class GalleryModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  readonly api = inject(ApiService);

  ngOnInit(): void {
    this.api.loadArtworks();
  }

  getEmoji(avatar: string): string {
    return AVATAR_OPTIONS.find((a) => a.id === avatar)?.emoji || '🎨';
  }
}
