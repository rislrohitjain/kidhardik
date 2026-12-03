import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { CRAYON_COLORS } from '../models/learning.models';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';
import { ThreeWorldComponent } from './three-world.component';

type StudioTab = 'fill' | 'draw' | '3d';
type BrushMode = 'crayon' | 'brush' | 'rainbow' | 'glitter' | 'eraser';

interface PointerPos {
  x: number;
  y: number;
}

interface SvgPart {
  id: string;
  label: string;
  type: 'circle' | 'rect' | 'path' | 'ellipse' | 'polygon';
  attrs: Record<string, string | number>;
}

interface ColoringTemplate {
  id: string;
  title: string;
  emoji: string;
  parts: SvgPart[];
  faceOverlay?: string;
}

const TEMPLATES: ColoringTemplate[] = [
  {
    id: 'sun',
    title: 'Smiling Sun',
    emoji: '🌞',
    parts: [
      { id: 'sky', label: 'Sky', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 320, rx: 24 } },
      { id: 'ray1', label: 'Top Ray', type: 'polygon', attrs: { points: '200,14 182,58 218,58' } },
      { id: 'ray2', label: 'Bottom Ray', type: 'polygon', attrs: { points: '200,306 182,262 218,262' } },
      { id: 'ray3', label: 'Left Ray', type: 'polygon', attrs: { points: '54,160 98,142 98,178' } },
      { id: 'ray4', label: 'Right Ray', type: 'polygon', attrs: { points: '346,160 302,142 302,178' } },
      { id: 'ray5', label: 'Sunbeam', type: 'polygon', attrs: { points: '96,56 138,76 116,98' } },
      { id: 'ray6', label: 'Sunbeam', type: 'polygon', attrs: { points: '304,56 262,76 284,98' } },
      { id: 'ray7', label: 'Sunbeam', type: 'polygon', attrs: { points: '96,264 138,244 116,222' } },
      { id: 'ray8', label: 'Sunbeam', type: 'polygon', attrs: { points: '304,264 262,244 284,222' } },
      { id: 'face', label: 'Sun Face', type: 'circle', attrs: { cx: 200, cy: 160, r: 84 } },
    ],
    faceOverlay: 'sun',
  },
  {
    id: 'apple-art',
    title: 'Juicy Apple',
    emoji: '🍎',
    parts: [
      { id: 'bg', label: 'Background', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 320, rx: 24 } },
      { id: 'stem', label: 'Stem', type: 'rect', attrs: { x: 192, y: 34, width: 16, height: 54, rx: 8 } },
      { id: 'leaf', label: 'Leaf', type: 'path', attrs: { d: 'M208,58 C240,22 285,38 268,75 C252,92 218,80 208,58 Z' } },
      { id: 'body', label: 'Apple Body', type: 'path', attrs: { d: 'M200,90 C140,68 88,118 96,192 C104,268 158,292 200,276 C242,292 296,268 304,192 C312,118 260,68 200,90 Z' } },
    ],
    faceOverlay: 'cute',
  },
  {
    id: 'rocket',
    title: 'Space Rocket',
    emoji: '🚀',
    parts: [
      { id: 'space', label: 'Space Sky', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 320, rx: 24 } },
      { id: 'finL', label: 'Left Fin', type: 'polygon', attrs: { points: '146,178 96,246 148,236' } },
      { id: 'finR', label: 'Right Fin', type: 'polygon', attrs: { points: '254,178 304,246 252,236' } },
      { id: 'flame', label: 'Fire Flame', type: 'polygon', attrs: { points: '170,242 230,242 200,304' } },
      { id: 'body', label: 'Rocket Body', type: 'path', attrs: { d: 'M152,102 L248,102 L254,242 L146,242 Z' } },
      { id: 'nose', label: 'Rocket Cone', type: 'polygon', attrs: { points: '200,22 152,102 248,102' } },
      { id: 'window', label: 'Window', type: 'circle', attrs: { cx: 200, cy: 158, r: 30 } },
    ],
  },
  {
    id: 'house',
    title: 'Sweet Home',
    emoji: '🏠',
    parts: [
      { id: 'sky', label: 'Sky', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 240 } },
      { id: 'grass', label: 'Garden Grass', type: 'rect', attrs: { x: 0, y: 240, width: 400, height: 80 } },
      { id: 'chimney', label: 'Chimney', type: 'rect', attrs: { x: 256, y: 52, width: 34, height: 64, rx: 6 } },
      { id: 'walls', label: 'House Walls', type: 'rect', attrs: { x: 102, y: 140, width: 196, height: 126, rx: 10 } },
      { id: 'roof', label: 'Roof', type: 'polygon', attrs: { points: '200,42 78,144 322,144' } },
      { id: 'door', label: 'Door', type: 'rect', attrs: { x: 174, y: 184, width: 52, height: 82, rx: 12 } },
      { id: 'winL', label: 'Window', type: 'rect', attrs: { x: 120, y: 168, width: 38, height: 38, rx: 8 } },
      { id: 'winR', label: 'Window', type: 'rect', attrs: { x: 242, y: 168, width: 38, height: 38, rx: 8 } },
    ],
  },
  {
    id: 'butterfly',
    title: 'Happy Butterfly',
    emoji: '🦋',
    parts: [
      { id: 'bg', label: 'Sky', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 320, rx: 24 } },
      { id: 'wl1', label: 'Top Left Wing', type: 'ellipse', attrs: { cx: 126, cy: 112, rx: 74, ry: 58 } },
      { id: 'wr1', label: 'Top Right Wing', type: 'ellipse', attrs: { cx: 274, cy: 112, rx: 74, ry: 58 } },
      { id: 'wl2', label: 'Bottom Left Wing', type: 'ellipse', attrs: { cx: 138, cy: 214, rx: 56, ry: 48 } },
      { id: 'wr2', label: 'Bottom Right Wing', type: 'ellipse', attrs: { cx: 262, cy: 214, rx: 56, ry: 48 } },
      { id: 'spotL', label: 'Wing Spot', type: 'circle', attrs: { cx: 120, cy: 110, r: 24 } },
      { id: 'spotR', label: 'Wing Spot', type: 'circle', attrs: { cx: 280, cy: 110, r: 24 } },
      { id: 'body', label: 'Butterfly Body', type: 'rect', attrs: { x: 186, y: 84, width: 28, height: 158, rx: 14 } },
      { id: 'head', label: 'Head', type: 'circle', attrs: { cx: 200, cy: 74, r: 24 } },
    ],
    faceOverlay: 'mini',
  },
  {
    id: 'cat-art',
    title: 'Cute Kitty',
    emoji: '🐱',
    parts: [
      { id: 'bg', label: 'Background', type: 'rect', attrs: { x: 0, y: 0, width: 400, height: 320, rx: 24 } },
      { id: 'earL', label: 'Left Ear', type: 'polygon', attrs: { points: '112,130 104,48 168,94' } },
      { id: 'earR', label: 'Right Ear', type: 'polygon', attrs: { points: '288,130 296,48 232,94' } },
      { id: 'body', label: 'Kitty Body', type: 'ellipse', attrs: { cx: 200, cy: 245, rx: 76, ry: 60 } },
      { id: 'head', label: 'Kitty Face', type: 'circle', attrs: { cx: 200, cy: 148, r: 78 } },
      { id: 'belly', label: 'Belly Patch', type: 'ellipse', attrs: { cx: 200, cy: 252, rx: 42, ry: 36 } },
    ],
    faceOverlay: 'kitty',
  },
];

@Component({
  selector: 'app-coloring-studio',
  standalone: true,
  imports: [ThreeWorldComponent],
  template: `
    <div class="studio-wrap animate-pop" (contextmenu)="$event.preventDefault()">
      <div class="studio-tabs">
        <button type="button" class="tab-pill" [class.active]="tab() === 'fill'" (click)="setTab('fill')">
          🪣 Tap-to-Fill Book
        </button>
        <button type="button" class="tab-pill" [class.active]="tab() === 'draw'" (click)="setTab('draw')">
          ✏️ Draw &amp; Trace
        </button>
        <button type="button" class="tab-pill" [class.active]="tab() === '3d'" (click)="setTab('3d')">
          🧊 3D Color Toys
        </button>
      </div>

      <div class="share-bar">
        <span class="share-label">🔗 Drawing Link:</span>
        <span
          class="share-url-text"
          role="button"
          tabindex="0"
          (click)="copyDrawingLink()"
          (keydown.enter)="copyDrawingLink()"
        >
          {{ shareUrl() }}
        </span>
        <button type="button" class="share-btn copy" (click)="copyDrawingLink()">
          {{ copied() ? '✅ Copied!' : '📋 Copy' }}
        </button>
        <button type="button" class="share-btn send" (click)="shareDrawingLink()">
          📤 Share
        </button>
      </div>

      @if (tab() === 'fill') {
        <div class="fill-layout">
          <div class="template-strip">
            @for (t of templates; track t.id) {
              <button
                type="button"
                class="tpl-btn"
                [class.active]="activeTpl().id === t.id"
                (click)="selectTemplate(t)"
              >
                <span class="tpl-emoji">{{ t.emoji }}</span>
                <span>{{ t.title }}</span>
              </button>
            }
          </div>

          <div class="canvas-card">
            <div
              class="fill-stage-wrap"
              (pointermove)="updateFillPointer($event)"
              (pointerleave)="fillPointer.set(null)"
            >
              <svg #fillSvg viewBox="0 0 400 320" class="fill-svg">
              @for (p of activeTpl().parts; track p.id) {
                @switch (p.type) {
                  @case ('rect') {
                    <rect
                      [attr.x]="p.attrs['x']"
                      [attr.y]="p.attrs['y']"
                      [attr.width]="p.attrs['width']"
                      [attr.height]="p.attrs['height']"
                      [attr.rx]="p.attrs['rx'] || 0"
                      [attr.fill]="getFill(p.id)"
                      stroke="#1E1B4B"
                      stroke-width="4"
                      class="paint-part"
                      (click)="paintPart(p)"
                    />
                  }
                  @case ('circle') {
                    <circle
                      [attr.cx]="p.attrs['cx']"
                      [attr.cy]="p.attrs['cy']"
                      [attr.r]="p.attrs['r']"
                      [attr.fill]="getFill(p.id)"
                      stroke="#1E1B4B"
                      stroke-width="4"
                      class="paint-part"
                      (click)="paintPart(p)"
                    />
                  }
                  @case ('ellipse') {
                    <ellipse
                      [attr.cx]="p.attrs['cx']"
                      [attr.cy]="p.attrs['cy']"
                      [attr.rx]="p.attrs['rx']"
                      [attr.ry]="p.attrs['ry']"
                      [attr.fill]="getFill(p.id)"
                      stroke="#1E1B4B"
                      stroke-width="4"
                      class="paint-part"
                      (click)="paintPart(p)"
                    />
                  }
                  @case ('polygon') {
                    <polygon
                      [attr.points]="p.attrs['points']"
                      [attr.fill]="getFill(p.id)"
                      stroke="#1E1B4B"
                      stroke-width="4"
                      stroke-linejoin="round"
                      class="paint-part"
                      (click)="paintPart(p)"
                    />
                  }
                  @case ('path') {
                    <path
                      [attr.d]="p.attrs['d']"
                      [attr.fill]="getFill(p.id)"
                      stroke="#1E1B4B"
                      stroke-width="4"
                      stroke-linejoin="round"
                      class="paint-part"
                      (click)="paintPart(p)"
                    />
                  }
                }
              }

              <!-- Smiling face overlays so pictures smile back at the child! -->
              @if (activeTpl().faceOverlay === 'sun') {
                <g pointer-events="none">
                  <circle cx="172" cy="148" r="7" fill="#1E1B4B" />
                  <circle cx="228" cy="148" r="7" fill="#1E1B4B" />
                  <circle cx="158" cy="166" r="9" fill="#FF85A1" opacity="0.6" />
                  <circle cx="242" cy="166" r="9" fill="#FF85A1" opacity="0.6" />
                  <path d="M174 176 Q200 202 226 176" stroke="#1E1B4B" stroke-width="5" fill="none" stroke-linecap="round" />
                </g>
              }
              @if (activeTpl().faceOverlay === 'cute') {
                <g pointer-events="none">
                  <circle cx="172" cy="176" r="7" fill="#1E1B4B" />
                  <circle cx="228" cy="176" r="7" fill="#1E1B4B" />
                  <path d="M176 202 Q200 226 224 202" stroke="#1E1B4B" stroke-width="5" fill="none" stroke-linecap="round" />
                </g>
              }
              @if (activeTpl().faceOverlay === 'kitty') {
                <g pointer-events="none">
                  <circle cx="170" cy="136" r="7" fill="#1E1B4B" />
                  <circle cx="230" cy="136" r="7" fill="#1E1B4B" />
                  <polygon points="200,152 191,163 209,163" fill="#FF5E7E" />
                  <path d="M180 172 Q200 190 220 172" stroke="#1E1B4B" stroke-width="4.5" fill="none" stroke-linecap="round" />
                  <line x1="120" y1="146" x2="154" y2="152" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
                  <line x1="120" y1="164" x2="154" y2="162" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
                  <line x1="280" y1="146" x2="246" y2="152" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
                  <line x1="280" y1="164" x2="246" y2="162" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round" />
                </g>
              }
              </svg>
              @if (fillPointer()) {
                <div
                  class="tool-pointer bucket-pointer"
                  [style.left.px]="fillPointer()!.x"
                  [style.top.px]="fillPointer()!.y"
                  aria-hidden="true"
                >
                  <span class="pointer-dot" [style.background]="activeColor()"></span>
                  <span class="pointer-icon">🪣</span>
                </div>
              }
            </div>

            <div class="palette-bar">
              @for (c of palette; track c.hex) {
                <button
                  type="button"
                  class="crayon-dot"
                  [style.background]="c.hex"
                  [class.active]="activeColor() === c.hex"
                  [attr.aria-label]="c.name"
                  [title]="c.name"
                  (click)="pickColor(c.hex, c.name)"
                ></button>
              }
              <label class="custom-color-btn" title="Pick Any Color!">
                <span>🎨</span>
                <input
                  type="color"
                  [value]="activeColor()"
                  (input)="pickCustomColor($event)"
                  aria-label="Pick any custom color"
                />
              </label>
            </div>

            <div class="canvas-actions">
              <button type="button" class="toy-btn gold" (click)="magicAutoFill()">✨ Magic Rainbow</button>
              <button type="button" class="toy-btn blue" (click)="resetFill()">🧹 Reset</button>
              <button type="button" class="toy-btn green" (click)="saveFillArt()" [disabled]="saving()">
                {{ saving() ? 'Saving...' : '💾 Save My Art!' }}
              </button>
            </div>
          </div>
        </div>
      }

      @if (tab() === 'draw') {
        <div class="draw-layout">
          <div class="trace-strip">
            <span class="strip-title">Trace Guide:</span>
            @for (g of traceGuides; track g) {
              <button
                type="button"
                class="trace-pill"
                [class.active]="traceGuide() === g"
                (click)="setTraceGuide(g)"
              >
                {{ g === 'none' ? 'Blank' : g }}
              </button>
            }
          </div>

          <div
            class="draw-board-wrap"
            (pointermove)="updateDrawPointer($event)"
            (pointerleave)="endStroke(); drawPointer.set(null)"
          >
            <canvas
              #drawCanvas
              width="720"
              height="440"
              class="draw-canvas"
              (contextmenu)="$event.preventDefault()"
              (pointerdown)="startStroke($event)"
              (pointermove)="moveStroke($event)"
              (pointerup)="endStroke()"
              (pointercancel)="endStroke()"
              (pointerleave)="endStroke()"
            ></canvas>
            @if (traceGuide() !== 'none') {
              <div class="trace-ghost" aria-hidden="true">{{ traceGuide() }}</div>
            }
            @if (drawPointer()) {
              <div
                class="tool-pointer brush-pointer"
                [class.eraser]="brushMode() === 'eraser'"
                [class.rainbow]="brushMode() === 'rainbow'"
                [style.left.px]="drawPointer()!.x"
                [style.top.px]="drawPointer()!.y"
                [style.width.px]="pointerDisplaySize()"
                [style.height.px]="pointerDisplaySize()"
                [style.borderColor]="brushMode() === 'eraser' ? '#1E1B4B' : activeColor()"
                [style.background]="pointerBg()"
                aria-hidden="true"
              >
                <span class="brush-badge">{{ pointerEmoji() }}</span>
              </div>
            }
          </div>

          <div class="draw-controls">
            <div class="tool-group">
              <button type="button" class="tool-pill" [class.active]="brushMode() === 'crayon'" (click)="selectBrush('crayon')">
                🖍️ Crayon
              </button>
              <button type="button" class="tool-pill" [class.active]="brushMode() === 'brush'" (click)="selectBrush('brush')">
                🖌️ Paint Brush
              </button>
              <button type="button" class="tool-pill" [class.active]="brushMode() === 'rainbow'" (click)="selectBrush('rainbow')">
                🌈 Rainbow
              </button>
              <button type="button" class="tool-pill" [class.active]="brushMode() === 'glitter'" (click)="selectBrush('glitter')">
                ✨ Glitter
              </button>
              <button type="button" class="tool-pill" [class.active]="brushMode() === 'eraser'" (click)="selectBrush('eraser')">
                🧽 Eraser
              </button>
              <button type="button" class="tool-pill" (click)="cycleSize()">
                ⚫ Size: {{ brushSize() }}px
              </button>
            </div>

            <div class="palette-bar">
              @for (c of palette; track c.hex) {
                <button
                  type="button"
                  class="crayon-dot"
                  [style.background]="c.hex"
                  [class.active]="activeColor() === c.hex && brushMode() !== 'eraser'"
                  [title]="c.name"
                  (click)="onPalettePick(c.hex, c.name)"
                ></button>
              }
              <label class="custom-color-btn" title="Pick Any Color!">
                <span>🎨</span>
                <input
                  type="color"
                  [value]="activeColor()"
                  (input)="pickCustomColor($event, true)"
                  aria-label="Pick any custom color"
                />
              </label>
            </div>

            <div class="canvas-actions">
              <button type="button" class="toy-btn blue" (click)="clearCanvas()">🗑️ Clear</button>
              <button type="button" class="toy-btn green" (click)="saveFreehandArt()" [disabled]="saving()">
                {{ saving() ? 'Saving...' : '💾 Save Drawing!' }}
              </button>
            </div>
          </div>
        </div>
      }

      @if (tab() === '3d') {
        <app-three-world />
      }
    </div>
  `,
  styles: [`
    .studio-wrap {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .studio-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.66);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 2px solid rgba(255, 255, 255, 0.92);
      box-shadow: 0 10px 24px rgba(30, 27, 75, 0.08);
    }
    .tab-pill {
      padding: 11px 20px;
      border-radius: 999px;
      border: 2px solid transparent;
      background: rgba(255, 255, 255, 0.78);
      font-weight: 800;
      font-size: 1.02rem;
      color: #1a163b;
      box-shadow: 0 4px 10px rgba(30, 27, 75, 0.06);
      transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease, background 0.18s ease;
    }
    .tab-pill.active {
      background: linear-gradient(135deg, #ff5e7e, #ff9966);
      color: #fff;
      border-color: rgba(255, 255, 255, 0.95);
      transform: translateY(-2px);
      box-shadow: 0 6px 0 rgba(217, 70, 108, 0.25), 0 10px 20px rgba(255, 94, 126, 0.28);
    }
    .share-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 2px solid rgba(255, 255, 255, 0.95);
      border-radius: 26px;
      padding: 10px 16px;
      box-shadow: 0 12px 26px rgba(49, 46, 129, 0.08), inset 0 2px 0 rgba(255, 255, 255, 0.9);
    }
    .share-label {
      font-weight: 700;
      color: #4338ca;
      white-space: nowrap;
    }
    .share-url-text {
      flex: 1;
      min-width: 140px;
      padding: 8px 12px;
      border-radius: 14px;
      border: 2px solid #e0e7ff;
      background: #f8fafc;
      color: #1e1b4b;
      font-weight: 600;
      font-size: 0.86rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
    }
    @media (max-width: 640px) {
      .studio-tabs {
        gap: 6px;
      }
      .tab-pill {
        flex: 1;
        padding: 10px 10px;
        font-size: 0.9rem;
        text-align: center;
      }
      .share-bar {
        padding: 8px 10px;
      }
      .share-label {
        display: none;
      }
      .canvas-card,
      .draw-layout {
        padding: 12px;
        border-radius: 24px;
      }
      .palette-bar {
        flex-wrap: nowrap;
        justify-content: flex-start;
        overflow-x: auto;
        width: 100%;
        padding: 6px 4px;
        -webkit-overflow-scrolling: touch;
      }
      .crayon-dot,
      .custom-color-btn {
        flex-shrink: 0;
        width: 44px;
        height: 44px;
      }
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
    .share-btn.copy {
      background: #4361ee;
    }
    .share-btn.send {
      background: linear-gradient(135deg, #10b981, #06d6a0);
      color: #064e3b;
    }
    .fill-layout {
      display: grid;
      grid-template-columns: minmax(170px, 220px) 1fr;
      gap: 18px;
      align-items: start;
    }
    @media (max-width: 820px) {
      .fill-layout {
        grid-template-columns: 1fr;
      }
    }
    .template-strip {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    @media (max-width: 820px) {
      .template-strip {
        flex-direction: row;
        overflow-x: auto;
        padding-bottom: 6px;
      }
    }
    .tpl-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 20px;
      border: 3px solid #fff;
      background: rgba(255, 255, 255, 0.88);
      font-weight: 700;
      font-size: 0.98rem;
      color: #1e1b4b;
      white-space: nowrap;
    }
    .tpl-btn.active {
      background: #4361ee;
      color: #fff;
      box-shadow: 0 8px 18px rgba(67, 97, 238, 0.28);
    }
    .tpl-emoji {
      font-size: 1.5rem;
    }
    .canvas-card {
      background: rgba(255, 255, 255, 0.94);
      border-radius: 30px;
      padding: 18px;
      border: 4px solid #fff;
      box-shadow: 0 18px 36px rgba(30, 27, 75, 0.12);
      display: flex;
      flex-direction: column;
      gap: 14px;
      align-items: center;
    }
    .fill-stage-wrap {
      position: relative;
      width: min(100%, 560px);
      cursor: none;
    }
    .fill-svg {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 24px;
      background: #fff;
      box-shadow: inset 0 0 0 3px #e2e8f0;
    }
    .paint-part {
      cursor: none;
      transition: opacity 0.15s;
    }
    .paint-part:hover {
      opacity: 0.9;
    }
    .palette-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }
    .crayon-dot {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 4px solid #fff;
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.16);
      transition: transform 0.15s;
    }
    .crayon-dot.active {
      transform: scale(1.24) translateY(-4px);
      outline: 4px solid #1e1b4b;
    }
    .custom-color-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 4px solid #fff;
      background: conic-gradient(#ff3b5c, #ffd166, #06d6a0, #3a86ff, #9b5de5, #ff3b5c);
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.18);
      display: grid;
      place-items: center;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      font-size: 1.1rem;
    }
    .custom-color-btn input[type='color'] {
      position: absolute;
      inset: 0;
      opacity: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }
    .canvas-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
    }
    .draw-layout {
      background: rgba(255, 255, 255, 0.94);
      border-radius: 30px;
      padding: 18px;
      border: 4px solid #fff;
      display: flex;
      flex-direction: column;
      gap: 14px;
      align-items: center;
    }
    .trace-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      justify-content: center;
    }
    .strip-title {
      font-weight: 700;
      color: #4338ca;
    }
    .trace-pill {
      padding: 8px 14px;
      border-radius: 14px;
      border: 2px solid #cbd5e1;
      background: #f8fafc;
      font-weight: 700;
      font-size: 1.05rem;
    }
    .trace-pill.active {
      background: #8338ec;
      border-color: #8338ec;
      color: #fff;
    }
    .draw-board-wrap {
      position: relative;
      width: min(100%, 720px);
      border-radius: 24px;
      overflow: hidden;
      border: 4px dashed #a5b4fc;
      background: #ffffff;
    }
    .draw-canvas {
      display: block;
      width: 100%;
      height: auto;
      touch-action: none;
      cursor: none;
    }
    .tool-pointer {
      position: absolute;
      pointer-events: none;
      transform: translate(-50%, -50%);
      z-index: 15;
    }
    .bucket-pointer {
      display: flex;
      align-items: center;
      gap: 2px;
      transform: translate(-25%, -75%);
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.25));
    }
    .bucket-pointer .pointer-dot {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid #1e1b4b;
    }
    .bucket-pointer .pointer-icon {
      font-size: 1.7rem;
      line-height: 1;
    }
    .brush-pointer {
      border-radius: 50%;
      border: 3px solid #1e1b4b;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brush-pointer.eraser {
      border-style: dashed;
      background: rgba(255, 255, 255, 0.85) !important;
    }
    .brush-pointer.rainbow {
      background: conic-gradient(#ff3b5c, #ffd166, #06d6a0, #3a86ff, #9b5de5, #ff3b5c) !important;
    }
    .brush-badge {
      position: absolute;
      top: -22px;
      right: -18px;
      font-size: 1.25rem;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22));
    }
    .trace-ghost {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: clamp(8rem, 22vw, 15rem);
      font-weight: 700;
      color: rgba(99, 102, 241, 0.18);
      pointer-events: none;
    }
    .draw-controls {
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: center;
    }
    .tool-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }
    .tool-pill {
      padding: 9px 16px;
      border-radius: 999px;
      border: 2px solid #cbd5e1;
      background: #fff;
      font-weight: 700;
    }
    .tool-pill.active {
      background: #1e1b4b;
      border-color: #1e1b4b;
      color: #fff;
    }
  `],
})
export class ColoringStudioComponent implements AfterViewInit, OnChanges {
  @Input() presetGuide: string | null = null;
  @Input() presetTab: StudioTab | null = null;
  @Input() presetTpl: string | null = null;

  @ViewChild('fillSvg') fillSvg?: ElementRef<SVGSVGElement>;
  @ViewChild('drawCanvas') drawCanvas?: ElementRef<HTMLCanvasElement>;

  private readonly router = inject(Router);
  private readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);
  private readonly api = inject(ApiService);

  readonly templates = TEMPLATES;
  readonly palette = CRAYON_COLORS;
  readonly traceGuides = ['none', 'A', 'B', 'C', 'अ', 'आ', '1', '2', '3', '⭐', '❤️'];

  readonly tab = signal<StudioTab>('fill');
  readonly activeTpl = signal<ColoringTemplate>(TEMPLATES[0]);
  readonly fills = signal<Record<string, string>>({});
  readonly activeColor = signal('#FF3B5C');
  readonly brushMode = signal<BrushMode>('crayon');
  readonly brushSize = signal(18);
  readonly traceGuide = signal('A');
  readonly saving = signal(false);
  readonly copied = signal(false);
  readonly fillPointer = signal<PointerPos | null>(null);
  readonly drawPointer = signal<PointerPos | null>(null);

  readonly shareUrl = computed(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kidhardik.vercel.app';
    const params = new URLSearchParams();
    params.set('mode', this.tab());
    if (this.tab() === 'fill') {
      params.set('tpl', this.activeTpl().id);
    } else if (this.tab() === 'draw' && this.traceGuide() !== 'none') {
      params.set('guide', this.traceGuide());
    }
    return `${origin}/drawing?${params.toString()}`;
  });

  private drawing = false;
  private lastX = 0;
  private lastY = 0;
  private hue = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['presetTpl'] && this.presetTpl) {
      const match = this.templates.find((t) => t.id === this.presetTpl);
      if (match) this.activeTpl.set(match);
    }
    if (changes['presetGuide'] && this.presetGuide) {
      this.traceGuide.set(this.presetGuide);
    }
    if (changes['presetTab'] && this.presetTab) {
      this.setTab(this.presetTab, false);
    }
  }

  ngAfterViewInit(): void {
    if (this.tab() === 'draw') {
      this.initCanvasBg();
    }
  }

  setTab(t: StudioTab, syncUrl = true): void {
    this.tab.set(t);
    this.speech.playPop();
    if (t === 'draw') {
      setTimeout(() => this.initCanvasBg(), 0);
    }
    if (syncUrl) {
      this.syncDrawingRoute();
    }
  }

  selectTemplate(t: ColoringTemplate): void {
    this.activeTpl.set(t);
    this.fills.set({});
    this.syncDrawingRoute();
    this.speech.playPop();
    this.speech.speak(`Let's color the ${t.title}!`);
  }

  private syncDrawingRoute(): void {
    const queryParams: Record<string, string> = { mode: this.tab() };
    if (this.tab() === 'fill') {
      queryParams['tpl'] = this.activeTpl().id;
    } else if (this.tab() === 'draw' && this.traceGuide() !== 'none') {
      queryParams['guide'] = this.traceGuide();
    }
    this.router.navigate(['/drawing'], { queryParams, replaceUrl: true });
  }

  async copyDrawingLink(): Promise<void> {
    const url = this.shareUrl();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      this.copied.set(true);
      this.speech.playColorFill();
      this.celebration.say('Drawing link copied! Share it with friends & family! 🔗🎨', 'super-smile');
      this.speech.speak('Drawing link copied! Now you can share it!');
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      this.copied.set(false);
    }
  }

  async shareDrawingLink(): Promise<void> {
    const url = this.shareUrl();
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: 'KidHardik Magic Drawing Studio',
          text: 'Come color, draw & play in 3D on KidHardik!',
          url,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to copy
      }
    }
    await this.copyDrawingLink();
  }

  pickColor(hex: string, name: string): void {
    this.activeColor.set(hex);
    this.speech.playPop();
    this.celebration.say(`Picked ${name}! Tap to fill color! 🎨`, 'happy');
  }

  pickCustomColor(event: Event, switchToBrush = false): void {
    const hex = (event.target as HTMLInputElement).value;
    if (!hex) return;
    if (switchToBrush && (this.brushMode() === 'eraser' || this.brushMode() === 'rainbow')) {
      this.brushMode.set('brush');
    }
    this.activeColor.set(hex);
    this.celebration.say('Picked a magical custom color! 🎨✨', 'happy');
  }

  getFill(partId: string): string {
    return this.fills()[partId] || '#FFFFFF';
  }

  paintPart(part: SvgPart): void {
    const color = this.activeColor();
    this.fills.update((curr) => ({ ...curr, [part.id]: color }));
    this.speech.playColorFill();
    this.celebration.cheer(`Yay! Colored the ${part.label}! +1 Star! 🌟`, 'super-smile', false);
    this.api.awardStars('drawing', `${this.activeTpl().id}-${part.id}`, 'color-fill', 1);
  }

  magicAutoFill(): void {
    const colors = ['#4CC9F0', '#FFD166', '#FF3B5C', '#06D6A0', '#FB5607', '#9B5DE5', '#FF85A1'];
    const next: Record<string, string> = {};
    this.activeTpl().parts.forEach((p, i) => {
      next[p.id] = i === 0 ? '#E0F2FE' : colors[i % colors.length];
    });
    this.fills.set(next);
    this.speech.playSmileWin();
    this.celebration.cheer('Woohoo! Rainbow Magic Coloring! 🌈😄', 'super-smile', true);
  }

  resetFill(): void {
    this.fills.set({});
    this.speech.playPop();
  }

  async saveFillArt(): Promise<void> {
    const svg = this.fillSvg?.nativeElement;
    if (!svg || this.saving()) return;
    this.saving.set(true);
    try {
      const xml = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject();
        img.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 480;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 600, 480);
      ctx.drawImage(img, 0, 0, 600, 480);
      URL.revokeObjectURL(url);
      const png = canvas.toDataURL('image/png');
      await this.api.saveArtwork(this.activeTpl().title, 'drawing', '2d-fill', png);
      this.speech.playSmileWin();
      this.celebration.cheer(`Saved ${this.activeTpl().title} to Gallery! +3 Stars! 🌟`, 'super-smile', true);
      this.speech.speak(`Awesome job! Your ${this.activeTpl().title} is saved!`);
    } finally {
      this.saving.set(false);
    }
  }

  selectBrush(mode: BrushMode): void {
    this.brushMode.set(mode);
    this.speech.playPop();
    const names: Record<BrushMode, string> = {
      crayon: 'Crayon',
      brush: 'Paint Brush',
      rainbow: 'Rainbow Brush',
      glitter: 'Glitter Sparkle Brush',
      eraser: 'Eraser',
    };
    this.celebration.say(`Selected ${names[mode]}! 🎨`, 'happy');
  }

  onPalettePick(hex: string, name: string): void {
    if (this.brushMode() === 'eraser' || this.brushMode() === 'rainbow') {
      this.brushMode.set('brush');
    }
    this.pickColor(hex, name);
  }

  updateFillPointer(e: PointerEvent): void {
    if (e.pointerType === 'touch') {
      this.fillPointer.set(null);
      return;
    }
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    this.fillPointer.set({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  updateDrawPointer(e: PointerEvent): void {
    if (e.pointerType === 'touch') {
      this.drawPointer.set(null);
      return;
    }
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    this.drawPointer.set({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  pointerDisplaySize(): number {
    const canvas = this.drawCanvas?.nativeElement;
    const scale = canvas && canvas.width ? canvas.getBoundingClientRect().width / canvas.width : 1;
    return Math.max(14, Math.round(this.brushSize() * scale));
  }

  pointerBg(): string {
    if (this.brushMode() === 'eraser') return 'rgba(255,255,255,0.8)';
    return `${this.activeColor()}55`;
  }

  pointerEmoji(): string {
    switch (this.brushMode()) {
      case 'brush':
        return '🖌️';
      case 'rainbow':
        return '🌈';
      case 'glitter':
        return '✨';
      case 'eraser':
        return '🧽';
      default:
        return '🖍️';
    }
  }

  setTraceGuide(g: string): void {
    this.traceGuide.set(g);
    this.syncDrawingRoute();
    this.speech.playPop();
    if (g !== 'none') {
      this.speech.speak(`Let's trace ${g}!`);
    }
  }

  cycleSize(): void {
    const sizes = [10, 18, 28, 40];
    const idx = sizes.indexOf(this.brushSize());
    this.brushSize.set(sizes[(idx + 1) % sizes.length]);
  }

  private initCanvasBg(): void {
    const canvas = this.drawCanvas?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  private canvasCoords(e: PointerEvent): [number, number] {
    const canvas = this.drawCanvas!.nativeElement;
    const rect = canvas.getBoundingClientRect();
    return [
      ((e.clientX - rect.left) / rect.width) * canvas.width,
      ((e.clientY - rect.top) / rect.height) * canvas.height,
    ];
  }

  startStroke(e: PointerEvent): void {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement | null;
    try {
      target?.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore if unsupported
    }
    this.drawing = true;
    [this.lastX, this.lastY] = this.canvasCoords(e);
  }

  moveStroke(e: PointerEvent): void {
    if (!this.drawing || !this.drawCanvas) return;
    const ctx = this.drawCanvas.nativeElement.getContext('2d');
    if (!ctx) return;
    const [x, y] = this.canvasCoords(e);
    const size = this.brushSize();

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size;

    if (this.brushMode() === 'eraser') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (this.brushMode() === 'rainbow') {
      this.hue = (this.hue + 8) % 360;
      ctx.strokeStyle = `hsl(${this.hue}, 92%, 56%)`;
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (this.brushMode() === 'brush') {
      ctx.globalAlpha = 0.72;
      ctx.shadowColor = this.activeColor();
      ctx.shadowBlur = Math.max(6, size * 0.45);
      ctx.strokeStyle = this.activeColor();
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (this.brushMode() === 'glitter') {
      ctx.globalAlpha = 0.65;
      ctx.strokeStyle = this.activeColor();
      ctx.lineWidth = Math.max(4, size * 0.5);
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
      const sparkleColors = [this.activeColor(), '#FFD166', '#FF5E7E', '#4CC9F0', '#9B5DE5'];
      for (let i = 0; i < 4; i++) {
        const ox = x + (Math.random() - 0.5) * size * 1.9;
        const oy = y + (Math.random() - 0.5) * size * 1.9;
        const r = 2 + Math.random() * (size * 0.22);
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Crayon texture
      ctx.strokeStyle = this.activeColor();
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.restore();
    this.lastX = x;
    this.lastY = y;
  }

  endStroke(): void {
    if (this.drawing) {
      this.drawing = false;
    }
  }

  clearCanvas(): void {
    this.initCanvasBg();
    this.speech.playPop();
  }

  async saveFreehandArt(): Promise<void> {
    const canvas = this.drawCanvas?.nativeElement;
    if (!canvas || this.saving()) return;
    this.saving.set(true);
    try {
      const png = canvas.toDataURL('image/png');
      const title = this.traceGuide() !== 'none' ? `Tracing ${this.traceGuide()}` : 'My Magic Drawing';
      await this.api.saveArtwork(title, 'drawing', 'freehand', png);
      this.speech.playSmileWin();
      this.celebration.cheer('Saved your beautiful drawing! +3 Stars! 🌟🎨', 'super-smile', true);
      this.speech.speak('Woohoo! Your drawing is saved in the gallery!');
    } finally {
      this.saving.set(false);
    }
  }
}
