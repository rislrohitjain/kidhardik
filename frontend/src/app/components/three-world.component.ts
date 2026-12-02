import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import * as THREE from 'three';
import { CRAYON_COLORS } from '../models/learning.models';
import { ApiService } from '../services/api.service';
import { CelebrationService } from '../services/celebration.service';
import { SpeechService } from '../services/speech.service';

type ToyModelId = 'apple' | 'rocket' | 'robot' | 'house' | 'shapes';

@Component({
  selector: 'app-three-world',
  standalone: true,
  template: `
    <div class="three-shell">
      <div class="three-toolbar">
        <div class="model-pills">
          @for (m of models; track m.id) {
            <button
              type="button"
              class="model-pill"
              [class.active]="activeModel() === m.id"
              (click)="selectModel(m.id)"
            >
              <span>{{ m.emoji }}</span>
              <span>{{ m.label }}</span>
            </button>
          }
        </div>
        <div class="three-actions">
          <button type="button" class="mini-btn" (click)="toggleSpin()">
            {{ autoSpin() ? '⏸️ Pause Spin' : '🔄 Spin 3D' }}
          </button>
          <button type="button" class="mini-btn magic" (click)="rainbowPaint()">🌈 Magic Color</button>
          <button type="button" class="toy-btn green save-3d" (click)="save3DSnapshot()" [disabled]="saving()">
            {{ saving() ? 'Saving...' : '📸 Save 3D Art' }}
          </button>
        </div>
      </div>

      <div
        class="three-stage-wrap"
        (contextmenu)="$event.preventDefault()"
        (pointermove)="updateStagePointer($event)"
        (pointerleave)="stagePointer.set(null)"
      >
        <div #stageHost class="three-stage"></div>
        @if (stagePointer()) {
          <div
            class="three-pointer"
            [style.left.px]="stagePointer()!.x"
            [style.top.px]="stagePointer()!.y"
            aria-hidden="true"
          >
            <span class="three-dot" [style.background]="activeColor()"></span>
            <span>🖌️</span>
          </div>
        }
        <div class="stage-hint">👆 Tap any 3D part to fill color! Drag to spin 360°!</div>
      </div>

      <div class="crayon-dock">
        @for (c of palette; track c.hex) {
          <button
            type="button"
            class="crayon-swatch"
            [style.background]="c.hex"
            [class.active]="activeColor() === c.hex"
            [attr.aria-label]="c.name"
            [title]="c.name"
            (click)="pickColor(c.hex, c.name)"
          ></button>
        }
      </div>
    </div>
  `,
  styles: [`
    .three-shell {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .three-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .model-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .model-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 15px;
      border-radius: 999px;
      border: 3px solid #e2e8f0;
      background: #fff;
      font-weight: 700;
      font-size: 0.98rem;
      color: #1e1b4b;
    }
    .model-pill.active {
      background: #4361ee;
      border-color: #4361ee;
      color: #fff;
      box-shadow: 0 6px 14px rgba(67, 97, 238, 0.3);
    }
    .three-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .mini-btn {
      border: 2px solid #cbd5e1;
      background: #fff;
      color: #1e1b4b;
      border-radius: 999px;
      padding: 10px 14px;
      font-weight: 700;
    }
    .mini-btn.magic {
      background: linear-gradient(135deg, #fde68a, #fbcfe8);
      border-color: #f472b6;
    }
    .save-3d {
      padding: 10px 18px;
      min-height: 42px;
      font-size: 0.95rem;
    }
    .three-stage-wrap {
      position: relative;
      border-radius: 28px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 35%, #ffffff 0%, #dbeafe 55%, #e0e7ff 100%);
      border: 4px solid #fff;
      box-shadow: inset 0 4px 20px rgba(67, 97, 238, 0.14), 0 14px 30px rgba(30, 27, 75, 0.14);
      height: clamp(300px, 48vh, 520px);
    }
    .three-stage {
      width: 100%;
      height: 100%;
      touch-action: none;
      cursor: none;
    }
    .three-pointer {
      position: absolute;
      pointer-events: none;
      transform: translate(-25%, -75%);
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 1.6rem;
      z-index: 12;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.25));
    }
    .three-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid #1e1b4b;
    }
    .stage-hint {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(255, 255, 255, 0.86);
      padding: 6px 16px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 0.9rem;
      color: #312e81;
      pointer-events: none;
      white-space: nowrap;
    }
    .crayon-dock {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      padding: 10px;
      background: rgba(255, 255, 255, 0.88);
      border-radius: 24px;
    }
    .crayon-swatch {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 4px solid #fff;
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.18);
      transition: transform 0.15s;
    }
    .crayon-swatch.active {
      transform: scale(1.22) translateY(-4px);
      outline: 4px solid #1e1b4b;
    }
  `],
})
export class ThreeWorldComponent implements AfterViewInit, OnDestroy {
  @ViewChild('stageHost', { static: true }) stageHost!: ElementRef<HTMLDivElement>;
  @Input() initialModel: ToyModelId = 'rocket';

  private readonly speech = inject(SpeechService);
  private readonly celebration = inject(CelebrationService);
  private readonly api = inject(ApiService);

  readonly palette = CRAYON_COLORS;
  readonly activeColor = signal('#FF3B5C');
  readonly activeModel = signal<ToyModelId>('rocket');
  readonly autoSpin = signal(true);
  readonly saving = signal(false);
  readonly stagePointer = signal<{ x: number; y: number } | null>(null);

  updateStagePointer(e: PointerEvent): void {
    if (e.pointerType === 'touch') {
      this.stagePointer.set(null);
      return;
    }
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    this.stagePointer.set({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  readonly models: { id: ToyModelId; label: string; emoji: string }[] = [
    { id: 'rocket', label: '3D Rocket', emoji: '🚀' },
    { id: 'apple', label: '3D Apple', emoji: '🍎' },
    { id: 'robot', label: '3D Buddy', emoji: '🤖' },
    { id: 'house', label: '3D House', emoji: '🏠' },
    { id: 'shapes', label: '3D Shapes', emoji: '🔺' },
  ];

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private toyGroup!: THREE.Group;
  private paintableMeshes: THREE.Mesh[] = [];
  private raycaster = new THREE.Raycaster();
  private animId = 0;
  private resizeObserver?: ResizeObserver;
  private isDragging = false;
  private dragMoved = false;
  private prevX = 0;
  private prevY = 0;
  private bounceTime = 0;

  ngAfterViewInit(): void {
    this.activeModel.set(this.initialModel || 'rocket');
    this.initScene();
    this.buildModel(this.activeModel());
    this.bindInteractions();
    this.animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
    this.resizeObserver?.disconnect();
    this.renderer?.dispose();
  }

  pickColor(hex: string, name: string): void {
    this.activeColor.set(hex);
    this.speech.playPop();
    this.celebration.say(`Picked ${name}! Now tap any 3D part to paint it! 🎨`, 'happy');
  }

  toggleSpin(): void {
    this.autoSpin.update((s) => !s);
  }

  selectModel(id: ToyModelId): void {
    this.activeModel.set(id);
    this.buildModel(id);
    this.speech.playPop();
    const m = this.models.find((x) => x.id === id);
    if (m) {
      this.speech.speak(`Let's color the ${m.label} in 3D!`);
    }
  }

  rainbowPaint(): void {
    const colors = ['#FF3B5C', '#FFD166', '#3A86FF', '#06D6A0', '#FB5607', '#9B5DE5', '#FF85A1'];
    this.paintableMeshes.forEach((mesh, idx) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.color.set(colors[idx % colors.length]);
    });
    this.bounceTime = 1.0;
    this.speech.playSmileWin();
    this.celebration.cheer('Rainbow Magic 3D! Everything looks colorful! 🌈✨', 'super-smile', true);
  }

  async save3DSnapshot(): Promise<void> {
    if (this.saving()) return;
    this.saving.set(true);
    this.renderer.render(this.scene, this.camera);
    const dataUrl = this.renderer.domElement.toDataURL('image/png');
    const label = this.models.find((m) => m.id === this.activeModel())?.label || '3D Toy';
    await this.api.saveArtwork(label, 'drawing', '3d-toy', dataUrl);
    this.saving.set(false);
    this.speech.playSmileWin();
    this.celebration.cheer(`Saved your ${label} to Gallery! +3 Stars! 🌟`, 'super-smile', true);
    this.speech.speak(`Awesome! Your ${label} is saved!`);
  }

  private initScene(): void {
    const host = this.stageHost.nativeElement;
    const width = host.clientWidth || 600;
    const height = host.clientHeight || 400;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 1.3, 5.4);
    this.camera.lookAt(0, 0.2, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    host.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 7, 6);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd166, 0.7);
    rimLight.position.set(-5, -2, -4);
    this.scene.add(rimLight);

    this.toyGroup = new THREE.Group();
    this.scene.add(this.toyGroup);

    this.resizeObserver = new ResizeObserver(() => {
      const w = host.clientWidth || 600;
      const h = host.clientHeight || 400;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
    this.resizeObserver.observe(host);
  }

  private addPaintablePart(
    geometry: THREE.BufferGeometry,
    colorHex: string,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    partName = 'Part',
  ): THREE.Mesh {
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.32,
      metalness: 0.08,
    });
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.userData = { partName };
    this.toyGroup.add(mesh);
    this.paintableMeshes.push(mesh);
    return mesh;
  }

  private buildModel(id: ToyModelId): void {
    while (this.toyGroup.children.length > 0) {
      const child = this.toyGroup.children[0] as THREE.Mesh;
      child.geometry?.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material?.dispose();
      }
      this.toyGroup.remove(child);
    }
    this.paintableMeshes = [];
    this.toyGroup.rotation.set(0.15, 0.3, 0);

    if (id === 'rocket') {
      this.addPaintablePart(new THREE.CylinderGeometry(0.65, 0.75, 2.0, 28), '#FFFFFF', [0, 0, 0], [0, 0, 0], 'Rocket Body');
      this.addPaintablePart(new THREE.ConeGeometry(0.68, 1.0, 28), '#FF3B5C', [0, 1.48, 0], [0, 0, 0], 'Rocket Nose');
      this.addPaintablePart(new THREE.SphereGeometry(0.32, 24, 24), '#4CC9F0', [0, 0.3, 0.6], [0, 0, 0], 'Window');
      this.addPaintablePart(new THREE.BoxGeometry(0.18, 0.9, 0.65), '#FFD166', [-0.8, -0.6, 0], [0, 0, 0.28], 'Left Fin');
      this.addPaintablePart(new THREE.BoxGeometry(0.18, 0.9, 0.65), '#FFD166', [0.8, -0.6, 0], [0, 0, -0.28], 'Right Fin');
      this.addPaintablePart(new THREE.ConeGeometry(0.45, 0.8, 20), '#FB5607', [0, -1.35, 0], [Math.PI, 0, 0], 'Rocket Flame');
    } else if (id === 'apple') {
      const appleBody = this.addPaintablePart(new THREE.SphereGeometry(1.15, 32, 32), '#FFFFFF', [0, -0.1, 0], [0, 0, 0], 'Apple');
      appleBody.scale.set(1.05, 0.92, 1.05);
      this.addPaintablePart(new THREE.CylinderGeometry(0.09, 0.12, 0.6, 16), '#A98467', [0, 1.05, 0], [0, 0, -0.15], 'Stem');
      const leaf = this.addPaintablePart(new THREE.SphereGeometry(0.38, 20, 20), '#06D6A0', [0.42, 1.1, 0], [0, 0, 0.5], 'Leaf');
      leaf.scale.set(1.2, 0.35, 0.7);
      // Cute smiling eyes on the apple!
      this.addPaintablePart(new THREE.SphereGeometry(0.11, 16, 16), '#1E1B4B', [-0.35, 0.15, 1.1], [0, 0, 0], 'Left Eye');
      this.addPaintablePart(new THREE.SphereGeometry(0.11, 16, 16), '#1E1B4B', [0.35, 0.15, 1.1], [0, 0, 0], 'Right Eye');
    } else if (id === 'robot') {
      this.addPaintablePart(new THREE.BoxGeometry(1.3, 1.1, 1.1), '#FFFFFF', [0, 1.15, 0], [0, 0, 0], 'Head');
      this.addPaintablePart(new THREE.SphereGeometry(0.18, 16, 16), '#4CC9F0', [-0.32, 1.25, 0.55], [0, 0, 0], 'Eye');
      this.addPaintablePart(new THREE.SphereGeometry(0.18, 16, 16), '#4CC9F0', [0.32, 1.25, 0.55], [0, 0, 0], 'Eye');
      this.addPaintablePart(new THREE.TorusGeometry(0.24, 0.06, 12, 24, Math.PI), '#FF5E7E', [0, 0.98, 0.54], [0, 0, Math.PI], 'Smile');
      this.addPaintablePart(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 12), '#FFD166', [0, 1.88, 0], [0, 0, 0], 'Antenna');
      this.addPaintablePart(new THREE.SphereGeometry(0.16, 16, 16), '#FF3B5C', [0, 2.15, 0], [0, 0, 0], 'Antenna Ball');
      this.addPaintablePart(new THREE.BoxGeometry(1.5, 1.4, 1.0), '#E2E8F0', [0, -0.25, 0], [0, 0, 0], 'Body');
      this.addPaintablePart(new THREE.CylinderGeometry(0.2, 0.2, 1.1, 16), '#9B5DE5', [-1.05, -0.15, 0], [0, 0, 0.35], 'Left Arm');
      this.addPaintablePart(new THREE.CylinderGeometry(0.2, 0.2, 1.1, 16), '#9B5DE5', [1.05, -0.15, 0], [0, 0, -0.35], 'Right Arm');
    } else if (id === 'house') {
      this.addPaintablePart(new THREE.BoxGeometry(2.0, 1.5, 1.7), '#FFFFFF', [0, -0.25, 0], [0, 0, 0], 'Walls');
      this.addPaintablePart(new THREE.ConeGeometry(1.65, 1.25, 4), '#FF5E7E', [0, 1.1, 0], [0, Math.PI / 4, 0], 'Roof');
      this.addPaintablePart(new THREE.BoxGeometry(0.55, 0.9, 0.12), '#FFB703', [0, -0.55, 0.85], [0, 0, 0], 'Door');
      this.addPaintablePart(new THREE.BoxGeometry(0.42, 0.42, 0.12), '#4CC9F0', [-0.58, 0.05, 0.85], [0, 0, 0], 'Window');
      this.addPaintablePart(new THREE.BoxGeometry(0.42, 0.42, 0.12), '#4CC9F0', [0.58, 0.05, 0.85], [0, 0, 0], 'Window');
      this.addPaintablePart(new THREE.BoxGeometry(0.32, 0.65, 0.32), '#A98467', [0.65, 1.25, -0.2], [0, 0, 0], 'Chimney');
    } else {
      this.addPaintablePart(new THREE.SphereGeometry(0.7, 28, 28), '#FF3B5C', [-1.2, 0.5, 0], [0, 0, 0], 'Sphere');
      this.addPaintablePart(new THREE.BoxGeometry(1.1, 1.1, 1.1), '#3A86FF', [1.1, 0.5, 0], [0.2, 0.4, 0], 'Cube');
      this.addPaintablePart(new THREE.ConeGeometry(0.7, 1.2, 24), '#FFD166', [-1.0, -0.85, 0.4], [0, 0, 0], 'Cone');
      this.addPaintablePart(new THREE.TorusGeometry(0.58, 0.22, 18, 36), '#06D6A0', [1.0, -0.85, 0.3], [0.4, 0.3, 0], 'Ring');
    }
  }

  private bindInteractions(): void {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.prevX = e.clientX;
      this.prevY = e.clientY;
    });

    dom.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.prevX;
      const dy = e.clientY - this.prevY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) this.dragMoved = true;
      this.toyGroup.rotation.y += dx * 0.012;
      this.toyGroup.rotation.x += dy * 0.012;
      this.prevX = e.clientX;
      this.prevY = e.clientY;
    });

    const handleUp = (e: PointerEvent) => {
      const wasClick = this.isDragging && !this.dragMoved;
      this.isDragging = false;
      if (!wasClick) return;

      const rect = dom.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      this.raycaster.setFromCamera(pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.paintableMeshes, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const mat = hitMesh.material as THREE.MeshStandardMaterial;
        mat.color.set(this.activeColor());
        this.bounceTime = 1.0;
        this.speech.playColorFill();
        const part = hitMesh.userData['partName'] || '3D shape';
        this.celebration.cheer(`Colored the ${part}! Great job! +1 Star! 🌟`, 'super-smile', false);
        this.api.awardStars('drawing', `3d-${this.activeModel()}`, '3d-color', 1);
      }
    };

    dom.addEventListener('pointerup', handleUp);
    dom.addEventListener('pointercancel', () => {
      this.isDragging = false;
    });
  }

  private animate = (): void => {
    this.animId = requestAnimationFrame(this.animate);
    if (this.autoSpin() && !this.isDragging) {
      this.toyGroup.rotation.y += 0.008;
    }
    if (this.bounceTime > 0) {
      this.bounceTime = Math.max(0, this.bounceTime - 0.06);
      const s = 1 + Math.sin(this.bounceTime * Math.PI) * 0.14;
      this.toyGroup.scale.set(s, s, s);
    }
    this.renderer.render(this.scene, this.camera);
  };
}
