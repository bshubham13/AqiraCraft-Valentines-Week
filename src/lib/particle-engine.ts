export type ParticleMode =
  | "ambient"
  | "gather"
  | "heart"
  | "initials"
  | "halo"
  | "ring"
  | "cocoa"
  | "teddy"
  | "seal"
  | "embrace"
  | "flame"
  | "valentine"
  | "burst";

export interface HeartStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface RingStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface CocoaStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface TeddyStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface SealStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface EmbraceStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface FlameStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface ValentineStyle {
  centerY: number;
  scale: number;
  alpha: number;
}

export interface InitialsStyle {
  text: string;
  alpha?: number;
  centerY?: number;
  widthFactor?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  seed: number;
  seed2: number;
  seed3: number;
  seed4: number;
  size: number;
  baseAlpha: number;
  phase: number;
  twSpeed: number;
  speed: number;
  pull: number;
  homeX: number;
  homeY: number;
  driftX: number;
  driftY: number;
  alpha: number;
}

interface HeartPoint {
  x: number;
  y: number;
  alpha: number;
}

interface RingSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  alpha: number;
  weight: number;
}

interface Point {
  x: number;
  y: number;
}

const POOL = 1300;
const DPR_CAP = 1.75;
const SPRITE_SIZE = 64;
const BURST_LIFE = 1.35;

const TAU = Math.PI * 2;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function fract(value: number): number {
  return value - Math.floor(value);
}

function hash(value: number): number {
  return fract(Math.sin(value * 127.1 + 311.7) * 43758.5453123);
}

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export class ParticleEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private sprite: HTMLCanvasElement;
  private particles: Particle[] = [];

  private w = 0;
  private h = 0;
  private dpr = 1;

  private mode: ParticleMode = "ambient";
  private returnMode: ParticleMode = "ambient";
  private formation = 0;
  private qualityScale = 1;
  private degraded = false;
  private warmupBuckets = 0;
  private frameMs = 0;
  private frameCount = 0;

  private heartStyle: HeartStyle = {
    centerY: 0.46,
    scale: 0.66,
    alpha: 0.42,
  };
  private heartPoints: HeartPoint[] = [];

  private ringVariant: "ring" | "halo" = "ring";
  private ringStyle: RingStyle = { centerY: 0.335, scale: 1.07, alpha: 0.95 };
  private ringPoints: HeartPoint[] = [];

  private cocoaStyle: CocoaStyle = { centerY: 0.52, scale: 1, alpha: 0.56 };
  private cocoaPoints: HeartPoint[] = [];

  private teddyStyle: TeddyStyle = { centerY: 0.46, scale: 1, alpha: 0.82 };
  private teddyPoints: HeartPoint[] = [];

  private sealStyle: SealStyle = { centerY: 0.44, scale: 1.06, alpha: 0.9 };
  private sealPoints: HeartPoint[] = [];

  private embraceStyle: EmbraceStyle = { centerY: 0.5, scale: 1.04, alpha: 0.9 };
  private embracePoints: HeartPoint[] = [];

  private flameStyle: FlameStyle = { centerY: 0.5, scale: 1.04, alpha: 0.9 };
  private flamePoints: HeartPoint[] = [];

  private valentineStyle: ValentineStyle = { centerY: 0.5, scale: 1.12, alpha: 0.96 };
  private valentinePoints: HeartPoint[] = [];

  private initialsStyle: InitialsStyle = { text: "A & M", alpha: 0.22, centerY: 0.48, widthFactor: 0.58 };
  private initialsPoints: Point[] = [];

  private time = 0;
  private burstElapsed = 0;
  private paused = false;
  private hidden = false;
  private offscreen = false;
  private reduced: boolean;
  private destroyed = false;

  constructor(canvas: HTMLCanvasElement, reduced = false) {
    this.canvas = canvas;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      throw new Error("Canvas 2D is unavailable");
    }
    this.ctx = context;
    this.reduced = reduced;
    this.sprite = this.createSprite();
    this.buildPool();
    this.resize();
    if (reduced) {
      this.renderStatic();
    }
  }

  get isReduced(): boolean {
    return this.reduced;
  }

  get currentMode(): ParticleMode {
    return this.mode;
  }

  get isDegraded(): boolean {
    return this.degraded;
  }

  private get isSmall(): boolean {
    return this.w < 700;
  }

  private get ambientBase(): number {
    return this.isSmall ? 136 : 170;
  }

  private get heartBase(): number {
    return this.isSmall ? 1100 : 1280;
  }

  private get ringBase(): number {
    if (this.ringVariant === "halo") return this.isSmall ? 1000 : 1120;
    return this.isSmall ? 1100 : 1280;
  }

  private get cocoaBase(): number {
    return this.isSmall ? 1040 : 1180;
  }

  private get teddyBase(): number {
    return this.isSmall ? 1080 : 1240;
  }

  private get sealBase(): number {
    return this.isSmall ? 1040 : 1180;
  }

  private get embraceBase(): number {
    return this.isSmall ? 1060 : 1220;
  }

  private get flameBase(): number {
    return this.isSmall ? 1040 : 1180;
  }

  private get valentineBase(): number {
    return this.isSmall ? 1180 : 1360;
  }

  private get initialsBase(): number {
    return this.isSmall ? 980 : 1120;
  }

  private get burstBase(): number {
    return this.isSmall ? 180 : 220;
  }

  private createSprite(): HTMLCanvasElement {
    const sprite = document.createElement("canvas");
    sprite.width = SPRITE_SIZE;
    sprite.height = SPRITE_SIZE;
    const sctx = sprite.getContext("2d");
    if (!sctx) return sprite;
    const half = SPRITE_SIZE / 2;
    const glow = sctx.createRadialGradient(half, half, 0, half, half, half);
    glow.addColorStop(0, "rgba(255, 247, 228, 1)");
    glow.addColorStop(0.14, "rgba(244, 214, 162, 0.96)");
    glow.addColorStop(0.34, "rgba(214, 178, 114, 0.48)");
    glow.addColorStop(0.64, "rgba(201, 168, 106, 0.12)");
    glow.addColorStop(1, "rgba(201, 168, 106, 0)");
    sctx.fillStyle = glow;
    sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    return sprite;
  }

  private buildPool(): void {
    for (let i = 0; i < POOL; i += 1) {
      const seed = hash(i + 1.13);
      const seed2 = hash(i * 0.731 + 2.7);
      const seed3 = hash(i * 1.337 + 5.1);
      const seed4 = hash(i * 2.117 + 7.9);
      const sizeCore = 1.15 + seed4 * 2.15;
      this.particles.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        seed,
        seed2,
        seed3,
        seed4,
        size: sizeCore,
        baseAlpha: 0.32 + seed2 * 0.56,
        phase: seed3 * TAU,
        twSpeed: 0.45 + seed * 1.35,
        speed: 0.12 + seed2 * 0.26,
        pull: 0.028 + seed3 * 0.024,
        homeX: 0,
        homeY: 0,
        driftX: 10 + seed3 * 28,
        driftY: 8 + seed4 * 22,
        alpha: 0,
      });
    }
  }

  resize(): void {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const sizeChanged = width !== this.w || height !== this.h || dpr !== this.dpr;
    if (!sizeChanged) return;

    this.w = width;
    this.h = height;
    this.dpr = dpr;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const first = !this._firstResize;
    const margin = Math.max(8, width * 0.025);
    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      const fx = fract(p.seed2 * 0.91 + p.seed * 0.37 + i * 0.61803398875);
      const fy = fract(p.seed3 * 0.83 + p.seed2 * 0.41 + i * 0.75487766625);
      p.homeX = margin + fx * (width - margin * 2);
      p.homeY = height * 0.055 + fy * height * 0.86;
      if (first) {
        p.x = p.homeX;
        p.y = p.homeY;
      }
    }
    this._firstResize = true;

    this.buildHeartPoints();
    this.buildRingPoints();
    this.buildCocoaPoints();
    this.buildTeddyPoints();
    this.buildSealPoints();
    this.buildEmbracePoints();
    this.buildFlamePoints();
    this.buildValentinePoints();
    this.buildInitialsPoints();

    if (this.reduced) {
      this.renderStatic();
    }
  }

  private _firstResize = false;

  private activeCount(mode: ParticleMode): number {
    const q = this.qualityScale;
    let base: number;
    switch (mode) {
      case "gather":
        base = lerp(this.ambientBase, this.heartBase, this.formation);
        break;
      case "heart":
        base = this.heartBase;
        break;
      case "halo":
        base = lerp(this.ambientBase, this.ringBase, this.formation);
        break;
      case "ring":
        base = this.ringBase;
        break;
      case "cocoa":
        base = lerp(this.ambientBase, this.cocoaBase, this.formation);
        break;
      case "teddy":
        base = this.teddyBase;
        break;
      case "seal":
        base = this.sealBase;
        break;
      case "embrace":
        base = this.embraceBase;
        break;
      case "flame":
        base = this.flameBase;
        break;
      case "valentine":
        base = this.valentineBase;
        break;
      case "initials":
        base = this.initialsBase;
        break;
      case "burst":
        base = this.burstBase;
        break;
      default:
        base = this.ambientBase;
    }
    return Math.max(40, Math.round(base * q));
  }

  /* Heart outline sampled evenly by arc length, with a fainter inner echo. */
  private buildHeartPoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const samples = 2200;
    const curve: Point[] = new Array(samples + 1);
    const cumulative: number[] = new Array(samples + 1);
    for (let i = 0; i <= samples; i += 1) {
      const t = (i / samples) * TAU;
      const sin = Math.sin(t);
      const x = 16 * sin * sin * sin;
      const y = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      curve[i] = { x, y };
      cumulative[i] =
        i === 0
          ? 0
          : cumulative[i - 1] + Math.hypot(x - curve[i - 1].x, y - curve[i - 1].y);
    }
    const total = cumulative[samples];

    const unit = Math.min(
      (this.w * this.heartStyle.scale) / 32,
      (this.h * 0.62) / 29,
    );
    const cx = this.w / 2;
    const cy = this.h * this.heartStyle.centerY;
    const count = this.heartBase;

    const sampleAt = (fraction: number): Point => {
      const target = fraction * total;
      let lo = 0;
      let hi = samples;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cumulative[mid] < target) lo = mid + 1;
        else hi = mid;
      }
      const idx = Math.max(1, lo);
      const span = cumulative[idx] - cumulative[idx - 1] || 1;
      const local = (target - cumulative[idx - 1]) / span;
      return {
        x: lerp(curve[idx - 1].x, curve[idx].x, local),
        y: lerp(curve[idx - 1].y, curve[idx].y, local),
      };
    };

    const mainTotal = count - Math.floor(count / 6);
    const innerTotal = Math.floor(count / 6);
    let mainIndex = 0;
    let innerIndex = 0;
    const points: HeartPoint[] = new Array(count);

    for (let i = 0; i < count; i += 1) {
      const inner = i % 6 === 0;
      const fraction = inner
        ? (innerIndex++ + 0.5) / Math.max(1, innerTotal)
        : (mainIndex++ + 0.5) / Math.max(1, mainTotal);
      const base = sampleAt(fract(fraction + 0.0007));
      const layerScale = inner ? 0.8 : 1;
      const jitter = unit * (inner ? 0.16 : 0.12);
      const jx = (hash(i * 3.17 + 1.3) - 0.5) * jitter * 2;
      const jy = (hash(i * 5.21 + 2.9) - 0.5) * jitter * 2;
      points[i] = {
        x: cx + base.x * unit * layerScale + jx,
        y: cy + base.y * unit * layerScale + jy,
        alpha: inner ? 0.42 + hash(i + 4.2) * 0.18 : 0.78 + hash(i + 1.7) * 0.22,
      };
    }
    this.heartPoints = points;
  }

  /*
   * Map a live particle index onto the full heart outline. The active count can
   * drop below the sampled outline (adaptive halving), so scaling the index keeps
   * every lobe, the top dip and the bottom point present instead of thinning the
   * shape into a single half-arc.
   */
  private heartPointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.heartPoints.length;
    if (len === 0) return undefined;
    const spread = Math.min(Math.max(1, active), len);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.heartPoints[mapped];
  }

  private ringPointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.ringPoints.length;
    if (len === 0) return undefined;
    const spread = Math.min(Math.max(1, active), len);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.ringPoints[mapped];
  }

  private cocoaPointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.cocoaPoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.cocoaPoints[mapped];
  }

  private teddyPointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.teddyPoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.teddyPoints[mapped];
  }

  private sealPointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.sealPoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.sealPoints[mapped];
  }

  private embracePointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.embracePoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.embracePoints[mapped];
  }

  private flamePointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.flamePoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.flamePoints[mapped];
  }

  private valentinePointAt(index: number, active: number): HeartPoint | undefined {
    const len = this.valentinePoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.valentinePoints[mapped];
  }

  private initialsPointAt(index: number, active: number): Point | undefined {
    const len = this.initialsPoints.length;
    if (len === 0) return undefined;
    const spread = Math.max(1, active);
    const mapped = Math.min(len - 1, Math.floor((index / spread) * len));
    return this.initialsPoints[mapped];
  }

  /*
   * Ring and halo formations. Local design space is 250 units tall: a circular
   * solitaire band with a brilliant-cut stone for the finale, or a thin luminous
   * circle for the proposal chapter. Adaptive halving is mapped across the whole
   * sampled shape so the formation never thins into a partial arc.
   */
  private buildRingPoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.ringBase;
    const unit = Math.min(this.w * 0.76, this.h * 0.46) * this.ringStyle.scale;
    const s = unit / 250;
    const cx = this.w / 2;
    const cy = this.h * this.ringStyle.centerY;
    const halo = this.ringVariant === "halo";
    const points: HeartPoint[] = [];

    const writeCircle = (
      radius: number,
      yc: number,
      alpha: number,
      n: number,
      jitter: number,
    ) => {
      for (let k = 0; k < n; k += 1) {
        const angle = (k / Math.max(1, n)) * TAU;
        const j = jitter * (0.5 + hash(k * 2.39 + radius) * 0.5);
        const lx = Math.cos(angle) * radius + (hash(k * 1.73 + 1.1) - 0.5) * j;
        const ly = yc + Math.sin(angle) * radius + (hash(k * 3.19 + 2.3) - 0.5) * j;
        points.push({
          x: cx + lx * s,
          y: cy + ly * s,
          alpha:
            alpha *
            (halo
              ? 0.68 + hash(k * 4.11 + 3.2) * 0.32
              : 0.78 + hash(k * 4.11 + 3.2) * 0.22),
        });
      }
    };

    if (halo) {
      const c1 = Math.round(count * 0.55);
      const c2 = Math.round(count * 0.28);
      writeCircle(94, 0, 0.96, c1, 0.7);
      writeCircle(82, 0, 0.5, c2, 0.6);
      writeCircle(104, 0, 0.34, count - c1 - c2, 0.7);
    } else {
      const c1 = Math.round(count * 0.42);
      const c2 = Math.round(count * 0.18);
      writeCircle(90, 34, 1, c1, 1.35);
      writeCircle(77, 34, 0.52, c2, 1.1);

      const segments: RingSegment[] = [
        { x1: -48, y1: -66, x2: 48, y2: -66, alpha: 0.95, weight: 1.3 },
        { x1: -48, y1: -66, x2: -26, y2: -112, alpha: 1, weight: 1.6 },
        { x1: -26, y1: -112, x2: 26, y2: -112, alpha: 1, weight: 1.5 },
        { x1: 26, y1: -112, x2: 48, y2: -66, alpha: 1, weight: 1.6 },
        { x1: -48, y1: -66, x2: 0, y2: -30, alpha: 0.94, weight: 1.9 },
        { x1: 48, y1: -66, x2: 0, y2: -30, alpha: 0.94, weight: 1.9 },
        { x1: -26, y1: -112, x2: -10, y2: -66, alpha: 0.58, weight: 1.05 },
        { x1: 26, y1: -112, x2: 10, y2: -66, alpha: 0.58, weight: 1.05 },
        { x1: -26, y1: -112, x2: 0, y2: -66, alpha: 0.48, weight: 1.05 },
        { x1: 26, y1: -112, x2: 0, y2: -66, alpha: 0.48, weight: 1.05 },
        { x1: -48, y1: -66, x2: 0, y2: -88, alpha: 0.46, weight: 1.05 },
        { x1: 48, y1: -66, x2: 0, y2: -88, alpha: 0.46, weight: 1.05 },
        { x1: 0, y1: -66, x2: 0, y2: -30, alpha: 0.36, weight: 0.85 },
      ];
      const totalWeight = segments.reduce((sum, seg) => sum + seg.weight, 0);
      const n = count - c1 - c2;

      for (let k = 0; k < n; k += 1) {
        const target = ((k + 0.5) / Math.max(1, n)) * totalWeight;
        let walked = 0;
        let chosen = segments[segments.length - 1];
        let local = 0;
        for (let sIndex = 0; sIndex < segments.length; sIndex += 1) {
          const seg = segments[sIndex];
          if (target <= walked + seg.weight || sIndex === segments.length - 1) {
            chosen = seg;
            local = clamp((target - walked) / seg.weight, 0, 1);
            break;
          }
          walked += seg.weight;
        }
        const jitter = 0.85;
        const lx =
          lerp(chosen.x1, chosen.x2, local) + (hash(k * 2.73 + 4.4) - 0.5) * jitter;
        const ly =
          lerp(chosen.y1, chosen.y2, local) + (hash(k * 5.17 + 6.6) - 0.5) * jitter;
        points.push({
          x: cx + lx * s,
          y: cy + ly * s,
          alpha: chosen.alpha * (0.8 + hash(k * 3.41 + 7.7) * 0.2),
        });
      }
    }

    this.ringPoints = points;
  }

  /*
   * Cocoa swirl — two tempered-spiral arms of cocoa dust and gold, used behind
   * the breaking chocolate sphere. Local design space is 250 units tall.
   */
  private buildCocoaPoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.cocoaBase;
    const unit = Math.min(this.w * 0.86, this.h * 0.6) * this.cocoaStyle.scale;
    const s = unit / 250;
    const cx = this.w / 2;
    const cy = this.h * this.cocoaStyle.centerY;
    const points: HeartPoint[] = [];
    const perArm = Math.ceil(count / 2);
    const TURNS = Math.PI * 2.55;

    for (let k = 0; k < count; k += 1) {
      const arm = k % 2;
      const local = Math.floor(k / 2);
      const t = (local + 0.5) / Math.max(1, perArm);
      const radius = 24 + 112 * Math.pow(t, 0.92);
      const angle = arm * Math.PI + t * TURNS;
      const jitter = 2.6 * (0.4 + hash(k * 2.17 + 1.4) * 0.6);
      const lx = Math.cos(angle) * radius + (hash(k * 3.71 + 2.2) - 0.5) * jitter;
      const ly = Math.sin(angle) * radius + (hash(k * 5.33 + 4.6) - 0.5) * jitter;
      points.push({
        x: cx + lx * s,
        y: cy + ly * s,
        alpha:
          (0.42 + 0.58 * t) * (0.74 + hash(k * 4.61 + 3.3) * 0.26),
      });
    }

    this.cocoaPoints = points;
  }

  /*
   * Teddy constellation — a sitting plush companion drawn in warm dust.
   * A field of points fills the head, ears, body, arms and feet with a rim-
   * weighted density so the silhouette reads as a keepsake; a denser, brighter
   * heart burns at the chest. Local design space is 320 × 340 units.
   */
  private buildTeddyPoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.teddyBase;
    const unit = Math.min(this.w * 0.72, this.h * 0.52) * this.teddyStyle.scale;
    const s = unit / 340;
    const cx = this.w / 2;
    const cy = this.h * this.teddyStyle.centerY;
    const originX = 160;
    const originY = 185;

    type Blob = {
      x: number;
      y: number;
      rx: number;
      ry: number;
      rot: number;
      w: number;
    };

    const blobs: Blob[] = [
      { x: 88, y: 76, rx: 34, ry: 34, rot: 0, w: 0.5 },
      { x: 232, y: 76, rx: 34, ry: 34, rot: 0, w: 0.5 },
      { x: 58, y: 250, rx: 33, ry: 64, rot: -0.18, w: 0.6 },
      { x: 262, y: 250, rx: 33, ry: 64, rot: 0.18, w: 0.6 },
      { x: 114, y: 314, rx: 46, ry: 41, rot: -0.1, w: 0.5 },
      { x: 206, y: 314, rx: 46, ry: 41, rot: 0.1, w: 0.5 },
      { x: 160, y: 244, rx: 97, ry: 103, rot: 0, w: 1.15 },
      { x: 160, y: 118, rx: 78, ry: 70, rot: 0, w: 1.1 },
    ];

    const totalWeight = blobs.reduce((sum, blob) => sum + blob.w, 0);
    const heartCount = Math.round(count * 0.2);
    const bodyCount = count - heartCount;
    const points: HeartPoint[] = new Array(count);

    const place = (lx: number, ly: number) => ({
      x: cx + (lx - originX) * s,
      y: cy + (ly - originY) * s,
    });

    for (let i = 0; i < bodyCount; i += 1) {
      const target = hash(i * 1.61 + 4.7) * totalWeight;
      let blob = blobs[blobs.length - 1];
      // Deterministic weighted pick.
      let acc = 0;
      for (let b = 0; b < blobs.length; b += 1) {
        acc += blobs[b].w;
        if (target <= acc || b === blobs.length - 1) {
          blob = blobs[b];
          break;
        }
      }

      const rim = hash(i * 2.27 + 1.9) < 0.52;
      const rad = rim
        ? 0.9 + hash(i * 3.13 + 2.6) * 0.1
        : Math.sqrt(hash(i * 4.31 + 5.9)) * 0.82;
      const angle = hash(i * 5.53 + 7.1) * TAU;
      const ex = Math.cos(angle) * rad * blob.rx;
      const ey = Math.sin(angle) * rad * blob.ry;
      const cos = Math.cos(blob.rot);
      const sin = Math.sin(blob.rot);
      const lx = blob.x + ex * cos - ey * sin;
      const ly = blob.y + ex * sin + ey * cos;
      const pt = place(lx, ly);
      points[i] = {
        x: pt.x,
        y: pt.y,
        alpha: rim
          ? 0.72 + hash(i + 2.4) * 0.28
          : 0.46 + hash(i + 6.1) * 0.4,
      };
    }

    // The chest heart — denser and brighter, so it always catches the eye.
    for (let k = 0; k < heartCount; k += 1) {
      const t = hash(k * 2.71 + 3.3) * TAU;
      const fill = Math.sqrt(hash(k * 4.17 + 8.2));
      const hx =
        16 * Math.sin(t) * Math.sin(t) * Math.sin(t);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const scale = 42 * fill;
      const lx = 160 + (hx / 16) * scale;
      const ly = 238 + (hy / 17) * scale * 0.9 + 10;
      const pt = place(lx, ly);
      points[bodyCount + k] = {
        x: pt.x,
        y: pt.y,
        alpha: 0.92 + hash(k + 1.3) * 0.2,
      };
    }

    this.teddyPoints = points;
  }

  /*
   * Seal constellation — a pressed medallion of warm wax seen from above: a
   * lobed bright rim, a filled body that deepens inward, a concentric
   * impression ring, and a small lit boss at the centre where the initials sit.
   * Local design space is 300 × 300 units, centred at the style's centerY.
   */
  private buildSealPoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.sealBase;
    const unit = Math.min(this.w * 0.82, this.h * 0.5) * this.sealStyle.scale;
    const s = unit / 300;
    const cx = this.w / 2;
    const cy = this.h * this.sealStyle.centerY;
    const points: HeartPoint[] = new Array(count);

    const rim = Math.round(count * 0.3);
    const ring = Math.round(count * 0.16);
    const core = Math.round(count * 0.12);
    const fill = count - rim - ring - core;

    /* The lobed outer rim, bright against the dark. */
    for (let i = 0; i < rim; i += 1) {
      const t = (i / rim) * TAU;
      const lobe = 1 + Math.sin(t * 18 + 0.4) * 0.055 + Math.sin(t * 7 - 0.8) * 0.03;
      const rad = 145 * lobe + (hash(i * 1.7 + 0.3) - 0.5) * 3.4;
      points[i] = {
        x: cx + Math.cos(t) * rad * s,
        y: cy + Math.sin(t) * rad * s,
        alpha: 0.8 + hash(i + 2.1) * 0.2,
      };
    }

    /* The filled body — denser and brighter toward the rim. */
    for (let k = 0; k < fill; k += 1) {
      const u = hash(k * 3.11 + 1.1);
      const rad = Math.sqrt(u) * 138;
      const angle = hash(k * 4.73 + 2.2) * TAU;
      points[rim + k] = {
        x: cx + Math.cos(angle) * rad * s,
        y: cy + Math.sin(angle) * rad * s,
        alpha: 0.38 + (rad / 138) * 0.36 + hash(k + 5.7) * 0.12,
      };
    }

    /* The concentric impression ring left by the die. */
    for (let j = 0; j < ring; j += 1) {
      const t = (j / Math.max(1, ring)) * TAU;
      const rad = 92 + Math.sin(t * 12 + 0.6) * 1.8;
      points[rim + fill + j] = {
        x: cx + Math.cos(t) * rad * s,
        y: cy + Math.sin(t) * rad * s,
        alpha: 0.68 + hash(j + 4.3) * 0.24,
      };
    }

    /* The lit boss at the centre, where the initials catch the light. */
    for (let m = 0; m < core; m += 1) {
      const rad = Math.sqrt(hash(m * 4.37 + 2.9)) * 28;
      const angle = hash(m * 5.71 + 1.3) * TAU;
      points[rim + fill + ring + m] = {
        x: cx + Math.cos(angle) * rad * s,
        y: cy + Math.sin(angle) * rad * s,
        alpha: 0.9 + hash(m + 3.3) * 0.2,
      };
    }

    this.sealPoints = points;
  }

  /*
   * The embrace: two great arms of warm light that sweep up from the bottom and
   * close like arms cupping the names, their wrists meeting at the base in a
   * bright knot, the top left gently open. Distinct from the perfect ring and
   * the filled seal by being a cradle with a lit seam.
   */
  private buildEmbracePoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.embraceBase;
    const unit = Math.min(this.w * 0.86, this.h * 0.52) * this.embraceStyle.scale;
    const s = unit / 300;
    const R = 150;
    const cx = this.w / 2;
    const cy = this.h * this.embraceStyle.centerY;
    const points: HeartPoint[] = [];

    const rim = Math.round(count * 0.34);
    const echo = Math.round(count * 0.18);
    const haze = Math.round(count * 0.34);
    const knot = count - rim - echo - haze;

    const DEG = Math.PI / 180;
    const writeArm = (start: number, end: number, n: number, radius: number, alpha: number) => {
      for (let k = 0; k < n; k += 1) {
        const f = (k + 0.5) / Math.max(1, n);
        const deg = start + (end - start) * f;
        const a = deg * DEG;
        const wobble = 1 + Math.sin(a * 9 + 0.6) * 0.02 + Math.sin(a * 4 - 1.1) * 0.014;
        const rad = radius * wobble + (hash(k * 1.93 + deg) - 0.5) * 2.6;
        points.push({
          x: cx + Math.cos(a) * rad * s,
          y: cy + Math.sin(a) * rad * s,
          alpha: alpha * (0.82 + hash(k * 2.7 + 1.4) * 0.18),
        });
      }
    };

    /* The two arms: right from just left of the top gap, round the right side,
       to the base; the left mirrored. Their wrists overlap at the base. */
    const rimHalf = Math.round(rim / 2);
    writeArm(292, 448, rimHalf, R, 1);
    writeArm(92, 248, rim - rimHalf, R, 1);

    /* A fainter inner echo of each arm, for depth. */
    const echoHalf = Math.round(echo / 2);
    writeArm(296, 444, echoHalf, R * 0.86, 0.5);
    writeArm(96, 244, echo - echoHalf, R * 0.86, 0.5);

    /* A low haze of warmth held inside the arms — never bright, never a disk. */
    for (let k = 0; k < haze; k += 1) {
      const rad = Math.sqrt(hash(k * 3.31 + 2.1)) * R * 0.78;
      const angle = hash(k * 5.13 + 4.4) * TAU;
      points.push({
        x: cx + Math.cos(angle) * rad * s,
        y: cy + Math.sin(angle) * rad * s * 0.96,
        alpha: 0.16 + (rad / (R * 0.78)) * 0.2 + hash(k + 8.2) * 0.08,
      });
    }

    /* The bright knot where the wrists meet, at the base. */
    for (let k = 0; k < knot; k += 1) {
      const spread = (hash(k * 2.47 + 1.7) - 0.5) * 30;
      const lift = (hash(k * 4.61 + 3.3) - 0.5) * 18;
      points.push({
        x: cx + spread * s,
        y: cy + R * 0.97 * s + lift * s,
        alpha: 0.9 + hash(k + 2.9) * 0.2,
      });
    }

    this.embracePoints = points;
  }

  /*
   * The flame: the two candle lights of the day, at last become one — a single
   * tall teardrop of warm light with a bright inner core, a low base haze and a
   * few embers drifting up from the tip. Pointed at the crown, widest a little
   * below the middle, closing to the wick. Distinct from the ring and the seal
   * by being a flame you could almost warm your hands on.
   */
  private buildFlamePoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.flameBase;
    const unit = Math.min(this.w * 0.8, this.h * 0.5) * this.flameStyle.scale;
    const s = unit / 300;
    const R = 140;
    const cx = this.w / 2;
    const cy = this.h * this.flameStyle.centerY;
    const points: HeartPoint[] = [];

    const W = R * 0.62;
    const yTop = -0.62 * R;
    const yBot = 0.52 * R;
    /* A teardrop: narrow at the crown, widening to about three-fifths down,
       then drawing back to the wick. */
    const shape = (f: number) => Math.sin(Math.PI * Math.pow(clamp(f, 0, 1), 1.32));

    const rim = Math.round(count * 0.42);
    const core = Math.round(count * 0.26);
    const haze = count - rim - core;

    /* The bright silhouette, right side down and left side up. */
    const rightN = Math.round(rim / 2);
    for (let k = 0; k < rightN; k += 1) {
      const f = (k + 0.5) / rightN;
      const hw = W * shape(f) + (hash(k * 1.7 + 0.5) - 0.5) * 1.8;
      points.push({
        x: cx + hw * s,
        y: cy + (yTop + f * (yBot - yTop)) * s,
        alpha: 0.8 + hash(k + 2.3) * 0.2,
      });
    }
    for (let k = 0; k < rim - rightN; k += 1) {
      const f = 1 - (k + 0.5) / (rim - rightN);
      const hw = W * shape(f) + (hash(k * 1.9 + 3.1) - 0.5) * 1.8;
      points.push({
        x: cx - hw * s,
        y: cy + (yTop + f * (yBot - yTop)) * s,
        alpha: 0.8 + hash(k + 4.7) * 0.2,
      });
    }

    /* The inner core, a smaller flame burning up inside the first. */
    const coreW = W * 0.5;
    const cTop = yTop + 0.34 * (yBot - yTop);
    const cBot = yBot - 0.02 * (yBot - yTop);
    for (let k = 0; k < core; k += 1) {
      const f = hash(k * 3.7 + 1.2);
      const hw = coreW * shape(f) * Math.sqrt(hash(k * 2.3 + 0.8));
      const side = hash(k * 5.1 + 2.4) < 0.5 ? 1 : -1;
      points.push({
        x: cx + side * hw * s,
        y: cy + (cTop + f * (cBot - cTop)) * s,
        alpha: 0.9 + hash(k + 6.1) * 0.2,
      });
    }

    /* A low haze at the wick, and a few embers lifting off the crown. */
    for (let k = 0; k < haze; k += 1) {
      if (k % 5 === 0) {
        const rise = hash(k * 4.4 + 1.1);
        points.push({
          x: cx + (hash(k * 2.2 + 2.2) - 0.5) * W * 0.5 * s,
          y: cy + (yTop - 0.05 * R - rise * 0.5 * R) * s,
          alpha: 0.3 + hash(k + 1.9) * 0.4,
        });
      } else {
        const rad = Math.sqrt(hash(k * 3.3 + 2.7)) * W * 1.35;
        const ang = hash(k * 5.9 + 4.2) * TAU;
        points.push({
          x: cx + Math.cos(ang) * rad * s,
          y: cy + (yBot - 0.05 * R) * s + Math.sin(ang) * rad * 0.42 * s,
          alpha: 0.14 + (1 - rad / (W * 1.35)) * 0.24 + hash(k + 8.3) * 0.08,
        });
      }
    }

    this.flamePoints = points;
  }

  /*
   * The Valentine heart — the week's largest formation: a bright heart drawn in
   * gold dust, densely filled so it reads as poured light, with a hot core
   * burning at its centre. Deliberately heavier and fuller than the thin opening
   * heart of Rose Day; this is the whole week gathered into one lit thing.
   */
  private buildValentinePoints(): void {
    if (this.w < 2 || this.h < 2) return;

    const count = this.valentineBase;
    const samples = 1800;
    const curve: Point[] = new Array(samples + 1);
    const cumulative: number[] = new Array(samples + 1);
    for (let i = 0; i <= samples; i += 1) {
      const t = (i / samples) * TAU;
      const sin = Math.sin(t);
      const x = 16 * sin * sin * sin;
      const y = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      curve[i] = { x, y };
      cumulative[i] =
        i === 0
          ? 0
          : cumulative[i - 1] + Math.hypot(x - curve[i - 1].x, y - curve[i - 1].y);
    }
    const total = cumulative[samples];

    const unit = Math.min(
      (this.w * this.valentineStyle.scale) / 32,
      (this.h * 0.66) / 29,
    );
    const cx = this.w / 2;
    const cy = this.h * this.valentineStyle.centerY;

    const sampleAt = (fraction: number): Point => {
      const target = fraction * total;
      let lo = 0;
      let hi = samples;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cumulative[mid] < target) lo = mid + 1;
        else hi = mid;
      }
      const idx = Math.max(1, lo);
      const span = cumulative[idx] - cumulative[idx - 1] || 1;
      const local = (target - cumulative[idx - 1]) / span;
      return {
        x: lerp(curve[idx - 1].x, curve[idx].x, local),
        y: lerp(curve[idx - 1].y, curve[idx].y, local),
      };
    };

    const points: HeartPoint[] = new Array(count);
    const outline = Math.round(count * 0.5);
    const fill = Math.round(count * 0.34);
    const core = count - outline - fill;

    /* The bright rim. */
    for (let i = 0; i < outline; i += 1) {
      const base = sampleAt((i + 0.5) / outline);
      const jitter = unit * 0.09;
      points[i] = {
        x: cx + base.x * unit + (hash(i * 3.17 + 1.3) - 0.5) * jitter,
        y: cy + base.y * unit + (hash(i * 5.21 + 2.9) - 0.5) * jitter,
        alpha: 0.82 + hash(i + 1.7) * 0.18,
      };
    }

    /* The poured-in fill: sample the rim, then pull each spark toward the
       centroid by a random fraction so the heart is lit from edge to core. */
    for (let k = 0; k < fill; k += 1) {
      const rim = sampleAt(hash(k * 2.71 + 0.6));
      const factor = Math.pow(hash(k * 4.37 + 2.2), 0.55) * 0.94;
      const px = rim.x * factor;
      const py = -1 + (rim.y + 1) * factor;
      const jitter = unit * 0.07;
      points[outline + k] = {
        x: cx + px * unit + (hash(k * 6.13 + 3.1) - 0.5) * jitter,
        y: cy + py * unit + (hash(k * 3.53 + 5.7) - 0.5) * jitter,
        alpha: 0.42 + (1 - factor) * 0.34 + hash(k + 4.2) * 0.16,
      };
    }

    /* The hot core. */
    for (let m = 0; m < core; m += 1) {
      const rad = Math.sqrt(hash(m * 4.19 + 2.9)) * unit * 2.2;
      const angle = hash(m * 5.73 + 1.3) * TAU;
      points[outline + fill + m] = {
        x: cx + Math.cos(angle) * rad,
        y: cy + Math.sin(angle) * rad - unit * 1.2,
        alpha: 0.9 + hash(m + 3.3) * 0.2,
      };
    }

    this.valentinePoints = points;
  }

  private buildInitialsPoints(): void {
    const text = (this.initialsStyle.text || "A & M").trim();
    if (!text) {
      this.initialsPoints = [];
      return;
    }

    const width = 600;
    const height = 300;
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return;

    const fontStack = '"Fraunces", "Iowan Old Style", Georgia, "Times New Roman", serif';
    octx.font = `italic 600 152px ${fontStack}`;
    const measured = Math.max(1, octx.measureText(text).width);
    const fontSize = Math.min(152, (width - 90) / (measured / 152));
    octx.font = `italic 600 ${fontSize}px ${fontStack}`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#ffffff";
    octx.fillText(text, width / 2, height / 2 + fontSize * 0.04);

    const image = octx.getImageData(0, 0, width, height).data;
    const step = 3;
    const raw: Point[] = [];
    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = image[(y * width + x) * 4 + 3];
        if (alpha > 96) {
          raw.push({ x, y });
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (raw.length < 8) return;

    /* Deterministic shuffle so the monogram assembles from all directions. */
    for (let i = raw.length - 1; i > 0; i -= 1) {
      const j = Math.floor(hash(i * 1.37 + 3.1) * (i + 1));
      const temp = raw[i];
      raw[i] = raw[j];
      raw[j] = temp;
    }

    const rawW = Math.max(1, maxX - minX);
    const rawH = Math.max(1, maxY - minY);
    const style = this.initialsStyle;
    const targetW = this.w * (style.widthFactor ?? 0.58);
    const scale = Math.min(
      targetW / rawW,
      (this.h * 0.24) / rawH,
    );
    const cx = this.w / 2;
    const cy = this.h * (style.centerY ?? 0.48);
    const rawCx = (minX + maxX) / 2;
    const rawCy = (minY + maxY) / 2;

    this.initialsPoints = raw.map((point) => ({
      x: cx + (point.x - rawCx) * scale,
      y: cy + (point.y - rawCy) * scale,
    }));
  }

  setReduced(reduced: boolean): void {
    if (this.reduced === reduced) return;
    this.reduced = reduced;
    if (reduced) {
      this.renderStatic();
    } else {
      this.lastTime = 0;
    }
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  setHidden(hidden: boolean): void {
    this.hidden = hidden;
  }

  setOffscreen(offscreen: boolean): void {
    this.offscreen = offscreen;
    if (!offscreen && this.reduced) this.renderStatic();
  }

  setHeartStyle(style: Partial<HeartStyle>): void {
    this.heartStyle = { ...this.heartStyle, ...style };
    this.buildHeartPoints();
    if (this.reduced && (this.mode === "heart" || this.mode === "gather")) {
      this.renderStatic();
    }
  }

  setInitials(style: InitialsStyle): void {
    this.initialsStyle = { ...this.initialsStyle, ...style };
    this.buildInitialsPoints();
    if (this.reduced && this.mode === "initials") this.renderStatic();
  }

  setRingStyle(style: Partial<RingStyle>, variant: "ring" | "halo" = "ring"): void {
    this.ringVariant = variant;
    this.ringStyle = { ...this.ringStyle, ...style };
    this.buildRingPoints();
    if (this.reduced && (this.mode === "ring" || this.mode === "halo")) this.renderStatic();
  }

  setCocoaStyle(style: Partial<CocoaStyle>): void {
    this.cocoaStyle = { ...this.cocoaStyle, ...style };
    this.buildCocoaPoints();
    if (this.reduced && this.mode === "cocoa") this.renderStatic();
  }

  setTeddyStyle(style: Partial<TeddyStyle>): void {
    this.teddyStyle = { ...this.teddyStyle, ...style };
    this.buildTeddyPoints();
    if (this.reduced && this.mode === "teddy") this.renderStatic();
  }

  setSealStyle(style: Partial<SealStyle>): void {
    this.sealStyle = { ...this.sealStyle, ...style };
    this.buildSealPoints();
    if (this.reduced && this.mode === "seal") this.renderStatic();
  }

  setEmbraceStyle(style: Partial<EmbraceStyle>): void {
    this.embraceStyle = { ...this.embraceStyle, ...style };
    this.buildEmbracePoints();
    if (this.reduced && this.mode === "embrace") this.renderStatic();
  }

  setFlameStyle(style: Partial<FlameStyle>): void {
    this.flameStyle = { ...this.flameStyle, ...style };
    this.buildFlamePoints();
    if (this.reduced && this.mode === "flame") this.renderStatic();
  }

  setValentineStyle(style: Partial<ValentineStyle>): void {
    this.valentineStyle = { ...this.valentineStyle, ...style };
    this.buildValentinePoints();
    if (this.reduced && this.mode === "valentine") this.renderStatic();
  }

  setFormation(value: number): void {
    this.formation = clamp(value, 0, 1);
    if (this.reduced && (this.mode === "gather" || this.mode === "halo" || this.mode === "cocoa")) {
      this.renderStatic();
    }
  }

  setMode(mode: ParticleMode): void {
    if (mode === "burst") return;
    this.mode = mode;
    if (mode === "gather") this.formation = 0;
    if (mode === "halo") {
      this.formation = 0;
      this.ringVariant = "halo";
      this.buildRingPoints();
    } else if (mode === "ring") {
      this.ringVariant = "ring";
      this.buildRingPoints();
    }
    if (mode === "heart") {
      this.heartStyle = { centerY: 0.335, scale: 0.78, alpha: 0.96 };
      this.buildHeartPoints();
    } else if (mode === "gather") {
      this.heartStyle = { centerY: 0.47, scale: 0.66, alpha: 0.44 };
      this.buildHeartPoints();
    }
    if (mode === "teddy") {
      this.buildTeddyPoints();
    }
    if (mode === "seal") {
      this.buildSealPoints();
    }
    if (mode === "embrace") {
      this.buildEmbracePoints();
    }
    if (mode === "flame") {
      this.buildFlamePoints();
    }
    if (mode === "valentine") {
      this.buildValentinePoints();
    }
    if (this.reduced) this.renderStatic();
  }

  burstAt(x: number, y: number, returnMode: ParticleMode = "ambient"): void {
    if (this.reduced) return;
    this.returnMode = returnMode === "burst" ? "ambient" : returnMode;
    this.mode = "burst";
    this.burstElapsed = 0;
    const active = this.activeCount("burst");
    for (let i = 0; i < active && i < this.particles.length; i += 1) {
      const p = this.particles[i];
      const angle = -Math.PI * (0.08 + hash(i * 2.71 + 1.2) * 0.84);
      const speed = 130 + hash(i * 3.31 + 4.8) * 470;
      p.x = x + (hash(i + 8.1) - 0.5) * 16;
      p.y = y + (hash(i + 9.7) - 0.5) * 16;
      p.vx = Math.cos(angle) * speed * (hash(i + 2.2) > 0.5 ? 1 : -1) * 0.8 + (hash(i + 4.4) - 0.5) * 140;
      p.vy = Math.sin(angle) * speed - 30;
      p.alpha = 0;
    }
  }

  private getAmbientPosition(p: Particle, time: number): Point {
    return {
      x:
        p.homeX +
        Math.sin(time * p.speed + p.phase) * p.driftX +
        Math.sin(time * 0.21 + p.phase * 2) * 3.2,
      y:
        p.homeY +
        Math.cos(time * p.speed * 0.82 + p.phase * 1.6) * p.driftY,
    };
  }

  private recordFrame(deltaMs: number): void {
    if (deltaMs <= 0 || deltaMs > 120) return;
    this.frameMs += deltaMs;
    this.frameCount += 1;
    if (this.frameCount < 72) return;
    const average = this.frameMs / this.frameCount;
    this.frameMs = 0;
    this.frameCount = 0;
    this.warmupBuckets += 1;
    if (this.warmupBuckets < 2) return;
    if (!this.degraded && average > 20) {
      this.degraded = true;
      this.qualityScale = 0.5;
    }
  }

  private lastTime = 0;

  tick(timeSeconds: number, deltaMs: number): void {
    if (this.destroyed || this.reduced || this.paused || this.hidden || this.offscreen) {
      return;
    }
    const elapsed = deltaMs > 0 ? deltaMs : 16.667;
    const dt = Math.min(Math.max(elapsed / 1000, 0.001), 0.05);
    const f = dt * 60;
    this.time = timeSeconds;
    this.lastTime = timeSeconds;
    this.recordFrame(elapsed);

    const mode = this.mode;
    const active = this.activeCount(mode);
    const quality = this.qualityScale;
    const heartPoints = this.heartPoints;
    const initialsPoints = this.initialsPoints;
    const hasInitials = initialsPoints.length > 0;
    const initialsAlpha = this.initialsStyle.alpha ?? 0.22;

    if (mode === "burst") this.burstElapsed += dt;

    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      let desired = 0;
      let advance = true;

      if (mode === "burst") {
        if (i < active) {
          desired =
            p.baseAlpha *
            clamp(1 - this.burstElapsed / BURST_LIFE, 0, 1) *
            (0.75 + 0.25 * Math.sin(timeSeconds * 6 + p.phase));
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 46 * dt;
          const drag = Math.pow(0.968, f);
          p.vx *= drag;
          p.vy *= drag;
          p.alpha += (desired - p.alpha) * clamp(0.22 * f, 0, 1);
          advance = false;
        }
      } else {
        const ambient = this.getAmbientPosition(p, timeSeconds);
        if (i < active || p.alpha > 0.006) {
          if (mode === "ambient") {
            if (i < active) {
              p.tx = ambient.x;
              p.ty = ambient.y;
              p.pull = 0.032;
              const twinkle = 0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase);
              desired = p.baseAlpha * (0.56 + 0.36 * twinkle);
            }
          } else if (mode === "gather") {
            if (i < active) {
              const hp = heartPoints[i] ?? heartPoints[heartPoints.length - 1];
              const form = this.formation;
              p.tx = lerp(ambient.x, hp.x + Math.sin(timeSeconds * 0.9 + p.phase) * 1.1, form);
              p.ty = lerp(ambient.y, hp.y + Math.cos(timeSeconds * 0.8 + p.phase) * 1.1, form);
              p.pull = 0.03 + form * 0.028;
              const breath = 0.86 + 0.14 * Math.sin(timeSeconds * p.twSpeed * 0.8 + p.phase);
              desired = lerp(
                p.baseAlpha * 0.68,
                p.baseAlpha * this.heartStyle.alpha * hp.alpha,
                form,
              ) * breath;
            }
          } else if (mode === "heart") {
            if (i < active) {
              const hp = this.heartPointAt(i, active);
              if (hp) {
                p.tx = hp.x + Math.sin(timeSeconds * 0.72 + p.phase) * 1.5;
                p.ty = hp.y + Math.cos(timeSeconds * 0.64 + p.phase) * 1.5;
                p.pull = 0.052;
                const shimmer =
                  0.72 + 0.28 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.heartStyle.alpha * hp.alpha * shimmer;
              }
            }
          } else if (mode === "halo") {
            if (i < active) {
              const rp = this.ringPointAt(i, active);
              if (rp) {
                const form = this.formation;
                p.tx = lerp(ambient.x, rp.x + Math.sin(timeSeconds * 0.58 + p.phase) * 1.5, form);
                p.ty = lerp(ambient.y, rp.y + Math.cos(timeSeconds * 0.52 + p.phase) * 1.5, form);
                p.pull = 0.03 + form * 0.026;
                const breath = 0.82 + 0.18 * Math.sin(timeSeconds * p.twSpeed * 0.78 + p.phase);
                desired = lerp(
                  p.baseAlpha * 0.68,
                  p.baseAlpha * this.ringStyle.alpha * rp.alpha,
                  form,
                ) * breath;
              }
            }
          } else if (mode === "cocoa") {
            if (i < active) {
              const cp = this.cocoaPointAt(i, active);
              if (cp) {
                const form = this.formation;
                p.tx = lerp(ambient.x, cp.x + Math.sin(timeSeconds * 0.72 + p.phase) * 1.6, form);
                p.ty = lerp(ambient.y, cp.y + Math.cos(timeSeconds * 0.64 + p.phase) * 1.6, form);
                p.pull = 0.03 + form * 0.027;
                const breath = 0.82 + 0.18 * Math.sin(timeSeconds * p.twSpeed * 0.76 + p.phase);
                desired =
                  lerp(
                    p.baseAlpha * 0.68,
                    p.baseAlpha * this.cocoaStyle.alpha * cp.alpha,
                    form,
                  ) * breath;
              }
            }
          } else if (mode === "teddy") {
            if (i < active) {
              const tp = this.teddyPointAt(i, active);
              if (tp) {
                p.tx = tp.x + Math.sin(timeSeconds * 0.52 + p.phase) * 1.3;
                p.ty = tp.y + Math.cos(timeSeconds * 0.47 + p.phase) * 1.3;
                p.pull = 0.05;
                const heartbeat = 0.82 + 0.18 * (0.5 + 0.5 * Math.sin(timeSeconds * 2.1 + p.phase * 0.4));
                const shimmer =
                  0.76 + 0.24 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.teddyStyle.alpha * tp.alpha * shimmer * heartbeat;
              }
            }
          } else if (mode === "seal") {
            if (i < active) {
              const sp = this.sealPointAt(i, active);
              if (sp) {
                p.tx = sp.x + Math.sin(timeSeconds * 0.4 + p.phase) * 0.9;
                p.ty = sp.y + Math.cos(timeSeconds * 0.35 + p.phase) * 0.9;
                p.pull = 0.05;
                const settle = 0.84 + 0.16 * (0.5 + 0.5 * Math.sin(timeSeconds * 0.85 + p.phase * 0.5));
                const shimmer =
                  0.76 + 0.24 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.sealStyle.alpha * sp.alpha * shimmer * settle;
              }
            }
          } else if (mode === "embrace") {
            if (i < active) {
              const ep = this.embracePointAt(i, active);
              if (ep) {
                p.tx = ep.x + Math.sin(timeSeconds * 0.4 + p.phase) * 1.2;
                p.ty = ep.y + Math.cos(timeSeconds * 0.34 + p.phase) * 1.2;
                p.pull = 0.05;
                const breath = 0.8 + 0.2 * (0.5 + 0.5 * Math.sin(timeSeconds * 1.3 + p.phase * 0.35));
                const shimmer =
                  0.74 + 0.26 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.embraceStyle.alpha * ep.alpha * shimmer * breath;
              }
            }
          } else if (mode === "flame") {
            if (i < active) {
              const fp = this.flamePointAt(i, active);
              if (fp) {
                p.tx = fp.x + Math.sin(timeSeconds * 0.5 + p.phase) * 1.1;
                p.ty = fp.y + Math.cos(timeSeconds * 0.42 + p.phase) * 1.1;
                p.pull = 0.05;
                const flicker = 0.78 + 0.22 * (0.5 + 0.5 * Math.sin(timeSeconds * 2.4 + p.phase * 0.6));
                const shimmer =
                  0.74 + 0.26 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.flameStyle.alpha * fp.alpha * shimmer * flicker;
              }
            }
          } else if (mode === "valentine") {
            if (i < active) {
              const vp = this.valentinePointAt(i, active);
              if (vp) {
                p.tx = vp.x + Math.sin(timeSeconds * 0.62 + p.phase) * 1.4;
                p.ty = vp.y + Math.cos(timeSeconds * 0.56 + p.phase) * 1.4;
                p.pull = 0.055;
                const beat = 0.84 + 0.16 * (0.5 + 0.5 * Math.sin(timeSeconds * 1.65 + p.phase * 0.3));
                const shimmer =
                  0.74 + 0.26 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.valentineStyle.alpha * vp.alpha * shimmer * beat;
              }
            }
          } else if (mode === "ring") {
            if (i < active) {
              const rp = this.ringPointAt(i, active);
              if (rp) {
                p.tx = rp.x + Math.sin(timeSeconds * 0.64 + p.phase) * 1.2;
                p.ty = rp.y + Math.cos(timeSeconds * 0.56 + p.phase) * 1.2;
                p.pull = 0.052;
                const shimmer =
                  0.7 + 0.3 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * this.ringStyle.alpha * rp.alpha * shimmer;
              }
            }
          } else if (mode === "initials") {
            if (i < active && hasInitials) {
              const ip = this.initialsPointAt(i, active);
              if (ip) {
                p.tx = ip.x + Math.sin(timeSeconds * 0.55 + p.phase) * 1.2 + (p.seed - 0.5) * 2;
                p.ty = ip.y + Math.cos(timeSeconds * 0.48 + p.phase) * 1.2 + (p.seed2 - 0.5) * 2;
                p.pull = 0.055;
                const glow = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(timeSeconds * p.twSpeed + p.phase));
                desired = p.baseAlpha * initialsAlpha * glow;
              }
            }
          }

          if (i < active) {
            const factor = clamp(p.pull * f, 0, 0.35);
            p.x += (p.tx - p.x) * factor;
            p.y += (p.ty - p.y) * factor;
          }
        }
      }

      if (advance) {
        const fade = clamp(
          (mode === "initials" || mode === "heart" || mode === "ring" ? 0.065 : 0.085) * f,
          0,
          0.6,
        );
        p.alpha += (desired - p.alpha) * fade;
      }
    }

    if (mode === "burst" && this.burstElapsed >= BURST_LIFE) {
      this.mode = this.returnMode;
      if (this.mode === "gather") this.formation = 0;
      this.burstElapsed = 0;
    }

    /* One draw pass, pooled sprites, no per-frame shadowBlur or allocation. */
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      if (p.alpha <= 0.006) continue;
      const drawSize = p.size * 4.6;
      ctx.globalAlpha = p.alpha;
      ctx.drawImage(this.sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  renderStatic(): void {
    if (this.destroyed) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = "lighter";

    const mode = this.mode === "burst" ? this.returnMode : this.mode;
    const active = this.activeCount(mode);
    const heartPoints = this.heartPoints;
    const form = mode === "gather" ? Math.max(this.formation, 0.92) : 0;

    for (let i = 0; i < active && i < this.particles.length; i += 1) {
      const p = this.particles[i];
      let x = p.homeX + (p.seed3 - 0.5) * 22;
      let y = p.homeY + (p.seed4 - 0.5) * 18;
      let alpha = p.baseAlpha * 0.55;

      if (mode === "heart") {
        const hp = this.heartPointAt(i, active);
        if (hp) {
          x = hp.x;
          y = hp.y;
          alpha = p.baseAlpha * this.heartStyle.alpha * hp.alpha * 0.92;
        }
      } else if (mode === "gather") {
        const hp = heartPoints[i] ?? heartPoints[heartPoints.length - 1];
        x = lerp(x, hp.x, form);
        y = lerp(y, hp.y, form);
        alpha = p.baseAlpha * this.heartStyle.alpha * hp.alpha * form + p.baseAlpha * 0.3 * (1 - form);
      } else if (mode === "ring" || mode === "halo") {
        const rp = this.ringPointAt(i, active);
        if (rp) {
          x = rp.x;
          y = rp.y;
          alpha = p.baseAlpha * this.ringStyle.alpha * rp.alpha * 0.92;
        }
      } else if (mode === "cocoa") {
        const cp = this.cocoaPointAt(i, active);
        if (cp) {
          const cocoaForm = Math.max(this.formation, 0.92);
          x = lerp(x, cp.x, cocoaForm);
          y = lerp(y, cp.y, cocoaForm);
          alpha = lerp(
            p.baseAlpha * 0.55,
            p.baseAlpha * this.cocoaStyle.alpha * cp.alpha,
            cocoaForm,
          );
        }
      } else if (mode === "initials") {
        const ip = this.initialsPointAt(i, active);
        if (ip) {
          x = ip.x;
          y = ip.y;
          alpha = p.baseAlpha * (this.initialsStyle.alpha ?? 0.22) * 0.95;
        }
      } else if (mode === "teddy") {
        const tp = this.teddyPointAt(i, active);
        if (tp) {
          x = tp.x;
          y = tp.y;
          alpha = p.baseAlpha * this.teddyStyle.alpha * tp.alpha * 0.94;
        }
      } else if (mode === "seal") {
        const sp = this.sealPointAt(i, active);
        if (sp) {
          x = sp.x;
          y = sp.y;
          alpha = p.baseAlpha * this.sealStyle.alpha * sp.alpha * 0.94;
        }
      } else if (mode === "embrace") {
        const ep = this.embracePointAt(i, active);
        if (ep) {
          x = ep.x;
          y = ep.y;
          alpha = p.baseAlpha * this.embraceStyle.alpha * ep.alpha * 0.92;
        }
      } else if (mode === "flame") {
        const fp = this.flamePointAt(i, active);
        if (fp) {
          x = fp.x;
          y = fp.y;
          alpha = p.baseAlpha * this.flameStyle.alpha * fp.alpha * 0.92;
        }
      } else if (mode === "valentine") {
        const vp = this.valentinePointAt(i, active);
        if (vp) {
          x = vp.x;
          y = vp.y;
          alpha = p.baseAlpha * this.valentineStyle.alpha * vp.alpha * 0.93;
        }
      }

      const drawSize = p.size * 4.4;
      ctx.globalAlpha = alpha;
      ctx.drawImage(this.sprite, x - drawSize / 2, y - drawSize / 2, drawSize, drawSize);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  destroy(): void {
    this.destroyed = true;
    this.particles = [];
    this.heartPoints = [];
    this.ringPoints = [];
    this.cocoaPoints = [];
    this.teddyPoints = [];
    this.sealPoints = [];
    this.embracePoints = [];
    this.flamePoints = [];
    this.valentinePoints = [];
    this.initialsPoints = [];
  }
}

/* Ticker glue kept here so the engine and the motion spine share one clock. */
export function attachParticleTicker(
  engine: ParticleEngine,
  ticker: typeof gsap.ticker,
): () => void {
  const onTick = (time: number, deltaTime: number) => {
    engine.tick(time, deltaTime);
  };
  ticker.add(onTick);
  return () => ticker.remove(onTick);
}
