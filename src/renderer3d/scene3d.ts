import * as THREE from 'three';
import { canCallFromHand, canRideFromHand } from '../engine/engine.ts';
import { canUnitIntercept } from '../engine/engine.ts';
import { getCardDef, opponentOf } from '../engine/state.ts';
import { getEffectiveStats } from '../engine/stats.ts';
import { CardDefinition, CircleId, GameEvent, GameState, PlayerId, Zone } from '../engine/types.ts';
import {
  CardRenderMode,
  drawBattleClashHex,
  getCardBackTexture,
  getCardFrontTexture,
  getGradeBadgeTexture,
  getHologramCutoutTexture,
  getPowerBadgeTexture,
  getPowerGainTexture,
  getTextureRevision,
  PowerBadgeBattleInfo,
  TRIGGER_ICON_URLS,
} from './cardTexture.ts';
import { getPlaymatTexture, TABLE_DEPTH, TABLE_WIDTH } from './playmatTexture.ts';
import {
  CARD_HEIGHT,
  CARD_THICKNESS,
  CARD_WIDTH,
  CardTransform,
  getCirclePosition,
  getDamagePosition,
  getDeckPosition,
  getDropPosition,
  getGuardPosition,
  getHandTransform,
  GUARD_CARD_SCALE,
} from './layout3d.ts';
import {
  getDefaultPortraitCamera,
  PORTRAIT_MAT_POS,
  PORTRAIT_MAT_ROT_X,
  PortraitSafeInsets,
  solvePortraitCameraForSafeRect,
} from './cameraFit.ts';

export interface Scene3DCallbacks {
  onReady?: () => void;
  onCircleClick: (playerId: PlayerId, circleId: CircleId, isTop: boolean) => void;
  onHandCardClick: (cardInstanceId: string) => void;
  onGuardCardClick?: (cardInstanceId: string) => void;
  onDamageCardClick?: (cardInstanceId: string) => void;
  onDropZoneClick?: (playerId: PlayerId) => void;
  onEmptyClick?: () => void;
  onCardHover?: (cardInstanceId: string | null) => void;
  onCardLongPress?: (cardInstanceId: string) => void;
  onCardLand?: (isVanguard: boolean) => void;
  onCardMove?: () => void;
  onCardRotate?: () => void;
  onDriveCardArrived?: (cardInstanceId: string) => void;
  onTriggerBurst?: (triggerType: string, cardInstanceId: string) => void;
  onBattleHexShow?: () => void;
  onContextRestored?: () => void;
}

export type CameraPanMode = 'CENTER' | 'LEFT' | 'RIGHT';

export interface Scene3DSelection {
  selectedHandCardId: string | null;
  selectedAttackerCircle: CircleId | null;
  selectedMoveCircle?: CircleId | null;
  playableActCircles?: CircleId[];
  playableDamageActIds?: string[];
  hasPlayableDropAct?: boolean;
  disabledHandCardIds?: Set<string>;
  redrawSelection: Set<string>;
  guardSelection?: Set<string>;
  chooseCardSelection?: Set<string>;
  interceptSelection?: Set<CircleId>;
  stagedShield?: number;
  stagedHasPG?: boolean;
  revealOpponentHand?: boolean;
  hideBottom3DHand?: boolean;
  hideTop3DHand?: boolean;
  suppressDamageFocus?: boolean;
}

interface Waypoint {
  pos: THREE.Vector3;
  rot: THREE.Euler;
  scale: number;
  duration: number;
  arcHeight: number;
  playMoveSound?: boolean;
}

interface CardMeshEntry {
  mesh: THREE.Mesh;
  selectionGlow: THREE.Mesh;
  pulseSelectionGlow?: boolean;
  powerSprite: THREE.Sprite;
  gradeSprite: THREE.Sprite;
  showBadges: boolean;
  isRested: boolean;
  isTopOwner: boolean;
  hasCritBadge: boolean;
  lastBadgeKey: string;
  startPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  startRot: THREE.Euler;
  targetRot: THREE.Euler;
  startScale: number;
  targetScale: number;
  startDelay: number;
  animElapsed: number;
  animDuration: number;
  arcHeight: number;
  queue: Waypoint[];
  lastZone: Zone | null;
  lastFieldPower: number | null;
  lastTextureKey: string;
  playMoveSoundOnStart?: boolean;
  playLandSound?: boolean;
  playLandIsVanguard?: boolean;
  hideAfterAnim?: boolean;
  standUpStartTimeMs?: number;
  hideBadgesUntilLand?: boolean;
  isTriggerReveal?: boolean;
}

interface PulseRing {
  mesh: THREE.Object3D;
  age: number;
  maxAge: number;
  delay?: number;
  triggerAtMs?: number;
}

interface HoloEntry {
  group: THREE.Group;
  standee: THREE.Mesh;
  ring: THREE.Mesh;
  beam: THREE.Mesh;
  baseY: number;
  phase: number;
  targetOpacity: number;
  currentScale: number;
  targetScale: number;
  active: boolean;
}

const ALL_CIRCLES: CircleId[] = ['FL', 'VC', 'FR', 'BL', 'BC', 'BR'];

// Render layers so 3D elements can interleave cleanly with 2D HUD layers:
// 0: Board (field cards, guard cards on GC, attack arrow)
// 1: Trigger / drive / damage reveal cards & trigger icon bursts (above side UI, below modals)
// 2: Battle clash power hexagons & power gain popups (above phase text, below hand & HUD)
// 3: 3D hand cards (at hand/HUD tier, above hex power text, below side UI & trigger cards)
const LAYER_BOARD = 0;
const LAYER_TRIGGER_OVERLAY = 1;
const LAYER_HEX_OVERLAY = 2;
const LAYER_HAND_OVERLAY = 3;

function setObjectLayer(obj: THREE.Object3D, layer: number): void {
  obj.traverse((child) => {
    child.layers.set(layer);
  });
}

export interface ViewTuning {
  camY: number;
  camZ: number;
  lookZ: number;
  fov: number;
  matOffsetY: number;
  matOffsetZ: number;
  matTiltX: number;
  oppHandY: number;
  oppHandZ: number;
  oppHandTiltX: number;
  oppHandScale: number;
  myHandY: number;
  myHandZ: number;
  myHandTiltX: number;
  myHandScale: number;
}

export const DEFAULT_VIEW_TUNING: ViewTuning = {
  camY: 6.3,
  camZ: 6.2,
  lookZ: 0.9,
  fov: 59,
  matOffsetY: 0.8,
  matOffsetZ: -0.15,
  matTiltX: 10,
  oppHandY: 0,
  oppHandZ: 0,
  oppHandTiltX: 0,
  oppHandScale: 1,
  myHandY: 0,
  myHandZ: 0,
  myHandTiltX: 0,
  myHandScale: 1,
};

interface BattleClashHex {
  sprite: THREE.Sprite;
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
  role: 'ATTACKER' | 'DEFENDER';
  currentPower: number;
  startPower: number;
  targetPower: number;
  rollElapsed: number;
  rollDuration: number;
  lastPaintedPower: number;
  isNullified: boolean;
  lastPaintedNullified: boolean;
  appearAge: number;
  pulseAge: number;
  closing: boolean;
  closeAge: number;
}

export class Vanguard3DScene {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private matGroup: THREE.Group;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private contextLost = false;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(-99, -99);
  private viewTuning: ViewTuning = { ...DEFAULT_VIEW_TUNING };

  private cardGeometry: THREE.BoxGeometry;
  private edgeMaterial: THREE.MeshBasicMaterial;
  private backMaterial: THREE.MeshBasicMaterial;
  private vcRingTex!: THREE.Texture;
  private rgRingTex!: THREE.Texture;
  private bloomTex!: THREE.Texture;
  private shockwaveRingTex!: THREE.Texture;
  private energyArcTex!: THREE.Texture;
  private cardGlowTex!: THREE.Texture;
  private triggerIconTextures = new Map<string, THREE.Texture>();
  private maxAnisotropy: number;
  private enableHolograms = false;

  private cardEntries = new Map<string, CardMeshEntry>();
  private holoEntries = new Map<string, HoloEntry>();
  private circlePads = new Map<string, THREE.Mesh>(); // invisible raycast hit pads: `${side}:${circleId}`
  private dropPads: THREE.Mesh[] = []; // invisible raycast hit pads for BOTTOM/TOP drop zones
  private baseCirclePlanes = new Map<string, THREE.Mesh>(); // individual static VC/RC mat circles hidden when highlighted
  private circleRings = new Map<string, THREE.Group>(); // bright pulsating mat-circle glow overlays
  private activeGlowRings = new Set<string>();
  private attackArrowGroup: THREE.Group | null = null;
  private attackArrowStreams: Array<{
    curve: THREE.QuadraticBezierCurve3;
    pulses: THREE.Group[];
  }> = [];
  private attackArrowAge = 0;
  private readonly attackArrowDuration = 0.8;
  private battleAtkHex: BattleClashHex | null = null;
  private battleDefHexes: BattleClashHex[] = [];
  private activeBattleKey: string | null = null;
  private pulseRings: PulseRing[] = [];
  private announcedPowerGain = new Map<string, number>();
  private lastEventSeq = -1;
  private revealedCardIds = new Set<string>();
  private revealOrder: string[] = [];
  private pendingStandUpCardIds = new Map<string, number>();
  private pendingPostStandUpDrawIds = new Set<string>();
  private fixedPerspective: PlayerId | null = null;
  private elapsedClock = 0;
  private shakeRemaining = 0;
  private shakeDuration = 0.24;
  private shakeIntensity = 0;
  private shakeSeed = 0;
  private baseCamPos = new THREE.Vector3(0, 6.3, 6.2);
  private baseCamLook = new THREE.Vector3(0, 0, 0.9);
  private baseCamFov = DEFAULT_VIEW_TUNING.fov;
  private currentCamLook = new THREE.Vector3(0, 0, 0.9);
  private portraitSafeInsets: PortraitSafeInsets | null = null;
  private focusDamageZone = false;
  private cameraPan: CameraPanMode = 'CENTER';
  private focusDamageCount = 0;

  private hoveredCardId: string | null = null;
  private isHandZoneHovered = false;
  private inspectedCardId: string | null = null;
  private longPressTimer: number | null = null;
  private longPressStartX = 0;
  private longPressStartY = 0;
  private suppressNextClick = false;
  private latestState: GameState | null = null;
  private latestRegistry: Record<string, CardDefinition> = {};
  private latestSelection: Scene3DSelection = {
    selectedHandCardId: null,
    selectedAttackerCircle: null,
    redrawSelection: new Set(),
  };

  private callbacks: Scene3DCallbacks;
  private sceneBgColor = new THREE.Color('#070b14');
  private hexOverlayCanvas: HTMLCanvasElement;
  private hexOverlayCtx: CanvasRenderingContext2D | null;
  private hexOverlayHasContent = false;
  private handOverlayCanvas: HTMLCanvasElement;
  private handOverlayCtx: CanvasRenderingContext2D | null;
  private handOverlayHasContent = false;
  private triggerOverlayCanvas: HTMLCanvasElement;
  private triggerOverlayCtx: CanvasRenderingContext2D | null;
  private triggerOverlayHasContent = false;
  private rafId = 0;
  private hasAnnouncedReady = false;
  private lastFrameTime = performance.now();
  private resizeObserver: ResizeObserver;
  private paused = false;
  private boardDirty = true;
  private handOverlayDirty = true;
  private hexOverlayDirty = true;
  private shadowMapDirty = true;
  private badgesDirty = true;
  private lastTextureRevision = -1;
  private lastHoverMoveTime = 0;
  private scratchVisibleMeshes: THREE.Mesh[] = [];
  private _tmpDesiredCamPos = new THREE.Vector3();
  private _tmpDesiredCamLook = new THREE.Vector3();
  private _tmpWorldVec = new THREE.Vector3();
  private _tmpLocalCam = new THREE.Vector3();
  private _tmpPwrAnchor = new THREE.Vector3();
  private _tmpGrdAnchor = new THREE.Vector3();
  private _tmpRay = new THREE.Vector3();
  private _tmpSavedCamPos = new THREE.Vector3();

  constructor(container: HTMLElement, callbacks: Scene3DCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = this.sceneBgColor;
    this.matGroup = new THREE.Group();
    this.matGroup.position.set(0, 0.8, -0.15);
    this.matGroup.rotation.set((10 * Math.PI) / 180, 0, 0);
    this.scene.add(this.matGroup);

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 600;
    this.camera = new THREE.PerspectiveCamera(59, w / h, 0.1, 60);
    this.applyCameraTransform();

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    container.appendChild(this.renderer.domElement);

    this.raycaster.layers.enableAll();

    const makeOverlayCanvas = (className: string): HTMLCanvasElement => {
      const c = document.createElement('canvas');
      c.className = `scene-overlay-canvas ${className}`;
      c.width = this.renderer.domElement.width;
      c.height = this.renderer.domElement.height;
      container.appendChild(c);
      return c;
    };
    this.hexOverlayCanvas = makeOverlayCanvas('hex-overlay-canvas');
    this.hexOverlayCtx = this.hexOverlayCanvas.getContext('2d');
    this.handOverlayCanvas = makeOverlayCanvas('hand-overlay-canvas');
    this.handOverlayCtx = this.handOverlayCanvas.getContext('2d');
    this.triggerOverlayCanvas = makeOverlayCanvas('trigger-overlay-canvas');
    this.triggerOverlayCtx = this.triggerOverlayCanvas.getContext('2d');

    this.maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy();

    // Transparent side edges + alphaTest front so the pinched-waist card silhouette has ZERO black rectangle behind it!
    this.cardGeometry = new THREE.BoxGeometry(CARD_WIDTH, CARD_THICKNESS, CARD_HEIGHT);
    this.edgeMaterial = new THREE.MeshBasicMaterial({
      visible: false,
    });
    this.backMaterial = new THREE.MeshBasicMaterial({
      map: getCardBackTexture(this.maxAnisotropy),
      fog: false,
      shadowSide: THREE.FrontSide,
    });

    this.setupLighting();
    this.setupTable();

    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.onPointerUp);
    this.renderer.domElement.addEventListener('pointercancel', this.onPointerUp);
    this.renderer.domElement.addEventListener('pointermove', this.onPointerMove);
    this.renderer.domElement.addEventListener('pointerleave', this.onPointerLeave);
    this.renderer.domElement.addEventListener('click', this.onClick);
    this.renderer.domElement.addEventListener('contextmenu', this.onContextMenu);
    this.renderer.domElement.addEventListener('webglcontextlost', this.onWebGLContextLost);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.onWebGLContextRestored);

    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(container);
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', this.onFullscreenChange);
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.animate();
  }

  private markSceneDirty(includeShadow = true): void {
    this.boardDirty = true;
    this.handOverlayDirty = true;
    this.hexOverlayDirty = true;
    this.badgesDirty = true;
    if (includeShadow) {
      this.shadowMapDirty = true;
    }
  }

  public setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;
    if (paused) {
      if (this.hasAnnouncedReady && this.rafId !== 0) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else {
      this.resumeLoopIfNeeded();
    }
  }

  private onVisibilityChange = (): void => {
    if (typeof document === 'undefined') return;
    if (document.hidden) {
      if (this.hasAnnouncedReady && this.rafId !== 0) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else {
      this.resumeLoopIfNeeded();
    }
  };

  private onWebGLContextLost = (ev: Event): void => {
    ev.preventDefault();
    this.contextLost = true;
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  };

  private onWebGLContextRestored = (): void => {
    this.contextLost = false;
    if (this.callbacks.onContextRestored) {
      this.callbacks.onContextRestored();
    } else {
      this.resumeLoopIfNeeded();
    }
  };

  private resumeLoopIfNeeded(): void {
    if (this.paused || this.contextLost) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.markSceneDirty(true);
    if (this.rafId === 0) {
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this.animate);
    }
  }

  private setupLighting(): void {
    const ambient = new THREE.AmbientLight('#c7d2fe', 0.9);
    ambient.layers.enable(LAYER_TRIGGER_OVERLAY);
    ambient.layers.enable(LAYER_HEX_OVERLAY);
    ambient.layers.enable(LAYER_HAND_OVERLAY);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight('#ffffff', 1.35);
    key.position.set(4, 13, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 30;
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -8;
    key.layers.enable(LAYER_TRIGGER_OVERLAY);
    key.layers.enable(LAYER_HEX_OVERLAY);
    key.layers.enable(LAYER_HAND_OVERLAY);
    this.scene.add(key);

    const rim = new THREE.PointLight('#3b82f6', 1.2, 22);
    rim.position.set(-5, 5, -6);
    rim.layers.enable(LAYER_TRIGGER_OVERLAY);
    rim.layers.enable(LAYER_HEX_OVERLAY);
    rim.layers.enable(LAYER_HAND_OVERLAY);
    this.scene.add(rim);
  }

  private setupTable(): void {
    // Official-style Vanguard Playmat textured onto the 3D tabletop
    const tableGeo = new THREE.PlaneGeometry(TABLE_WIDTH, TABLE_DEPTH);
    const tableMat = new THREE.MeshStandardMaterial({
      map: getPlaymatTexture(this.maxAnisotropy),
      roughness: 0.78,
      metalness: 0.06,
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.rotation.x = -Math.PI / 2;
    table.receiveShadow = true;
    this.matGroup.add(table);

    // Load official HD Vanguard (red) & Rear-guard (green) circle icons for flush mat glows & placement bursts
    const texLoader = new THREE.TextureLoader();
    this.vcRingTex = texLoader.load('mat/vc_circle.jpg');
    this.vcRingTex.colorSpace = THREE.SRGBColorSpace;
    this.vcRingTex.anisotropy = this.maxAnisotropy;
    this.rgRingTex = texLoader.load('mat/rg_circle.jpg');
    this.rgRingTex.colorSpace = THREE.SRGBColorSpace;
    this.rgRingTex.anisotropy = this.maxAnisotropy;

    for (const [tType, url] of Object.entries(TRIGGER_ICON_URLS)) {
      const tTex = texLoader.load(url);
      tTex.colorSpace = THREE.SRGBColorSpace;
      tTex.anisotropy = this.maxAnisotropy;
      this.triggerIconTextures.set(tType, tTex);
    }

    // Create soft radial bloom texture so mat-circle glows pop vividly even around occupied cards
    const bloomCanvas = document.createElement('canvas');
    bloomCanvas.width = 256;
    bloomCanvas.height = 256;
    const bctx = bloomCanvas.getContext('2d')!;
    const bg = bctx.createRadialGradient(128, 128, 28, 128, 128, 128);
    bg.addColorStop(0.0, 'rgba(255,255,255,0.2)');
    bg.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    bg.addColorStop(0.6, 'rgba(255,255,255,0.25)');
    bg.addColorStop(0.82, 'rgba(255,255,255,0.06)');
    bg.addColorStop(1.0, 'rgba(255,255,255,0)');
    bctx.fillStyle = bg;
    bctx.fillRect(0, 0, 256, 256);
    const bloomTex = new THREE.CanvasTexture(bloomCanvas);
    this.bloomTex = bloomTex;

    // Procedural feathered luminous shockwave ring texture (pure white RGB for clean AdditiveBlending tinting)
    const swCanvas = document.createElement('canvas');
    swCanvas.width = 512;
    swCanvas.height = 512;
    const swCtx = swCanvas.getContext('2d')!;
    const swGrad = swCtx.createRadialGradient(256, 256, 0, 256, 256, 252);
    swGrad.addColorStop(0.0, 'rgba(255,255,255,0)');
    swGrad.addColorStop(0.54, 'rgba(255,255,255,0)');
    swGrad.addColorStop(0.66, 'rgba(255,255,255,0.14)');
    swGrad.addColorStop(0.75, 'rgba(255,255,255,0.52)');
    swGrad.addColorStop(0.80, 'rgba(255,255,255,0.92)');
    swGrad.addColorStop(0.84, 'rgba(255,255,255,0.58)');
    swGrad.addColorStop(0.91, 'rgba(255,255,255,0.15)');
    swGrad.addColorStop(1.0, 'rgba(255,255,255,0)');
    swCtx.fillStyle = swGrad;
    swCtx.fillRect(0, 0, 512, 512);
    // Crisp plasma crest highlights
    swCtx.save();
    swCtx.strokeStyle = 'rgba(255,255,255,0.92)';
    swCtx.shadowColor = 'rgba(255,255,255,0.85)';
    swCtx.shadowBlur = 12;
    swCtx.lineWidth = 5.0;
    swCtx.beginPath();
    swCtx.arc(256, 256, 202, 0, Math.PI * 2);
    swCtx.stroke();
    swCtx.lineWidth = 2.0;
    swCtx.strokeStyle = 'rgba(255,255,255,0.55)';
    swCtx.beginPath();
    swCtx.arc(256, 256, 184, 0, Math.PI * 2);
    swCtx.stroke();
    swCtx.restore();
    this.shockwaveRingTex = new THREE.CanvasTexture(swCanvas);

    // Procedural Vanguard-style segmented arcane/tech energy arc ring for rotating shockwave detail
    const arcCanvas = document.createElement('canvas');
    arcCanvas.width = 512;
    arcCanvas.height = 512;
    const arcCtx = arcCanvas.getContext('2d')!;
    arcCtx.clearRect(0, 0, 512, 512);
    arcCtx.save();
    arcCtx.translate(256, 256);
    arcCtx.lineCap = 'round';
    arcCtx.shadowColor = 'rgba(255,255,255,1.0)';
    arcCtx.shadowBlur = 18;
    // 4 bold glowing curved arc segments
    for (let i = 0; i < 4; i++) {
      const a0 = (i * Math.PI) / 2 + 0.12;
      const a1 = a0 + Math.PI / 2 - 0.30;
      arcCtx.strokeStyle = 'rgba(255,255,255,1.0)';
      arcCtx.lineWidth = 7.5;
      arcCtx.beginPath();
      arcCtx.arc(0, 0, 198, a0, a1);
      arcCtx.stroke();

      // Offset outer filigree arc
      arcCtx.strokeStyle = 'rgba(255,255,255,0.78)';
      arcCtx.lineWidth = 3.2;
      arcCtx.beginPath();
      arcCtx.arc(0, 0, 218, a0 + 0.1, a1 - 0.06);
      arcCtx.stroke();

      // Crisp 4-point star glint at each arc's leading edge
      const gx = Math.cos(a1) * 198;
      const gy = Math.sin(a1) * 198;
      arcCtx.fillStyle = 'rgba(255,255,255,1.0)';
      arcCtx.beginPath();
      arcCtx.moveTo(gx, gy - 12);
      arcCtx.lineTo(gx + 3.5, gy - 3.5);
      arcCtx.lineTo(gx + 12, gy);
      arcCtx.lineTo(gx + 3.5, gy + 3.5);
      arcCtx.lineTo(gx, gy + 12);
      arcCtx.lineTo(gx - 3.5, gy + 3.5);
      arcCtx.lineTo(gx - 12, gy);
      arcCtx.lineTo(gx - 3.5, gy - 3.5);
      arcCtx.closePath();
      arcCtx.fill();
    }
    // Crisp inner calibration ticks
    arcCtx.shadowBlur = 6;
    arcCtx.strokeStyle = 'rgba(255,255,255,0.65)';
    arcCtx.lineWidth = 2.2;
    for (let i = 0; i < 24; i++) {
      const ang = (i * Math.PI * 2) / 24;
      const rIn = i % 3 === 0 ? 174 : 181;
      const rOut = 190;
      arcCtx.beginPath();
      arcCtx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
      arcCtx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
      arcCtx.stroke();
    }
    arcCtx.restore();
    this.energyArcTex = new THREE.CanvasTexture(arcCanvas);

    // Exact concave pinched-waist card-silhouette golden glow matching the 2D hand drop-shadow
    const pad = 104;
    const cgW = 512 + pad * 2;
    const cgH = 746 + pad * 2;
    const cgCanvas = document.createElement('canvas');
    cgCanvas.width = cgW;
    cgCanvas.height = cgH;
    const cgCtx = cgCanvas.getContext('2d')!;
    const traceConcaveSilhouette = () => {
      cgCtx.beginPath();
      cgCtx.moveTo(pad + 56, pad + 48);
      cgCtx.lineTo(pad + 452, pad + 48);
      cgCtx.lineTo(pad + 478, pad + 74);
      cgCtx.quadraticCurveTo(pad + 430, pad + 346, pad + 478, pad + 636);
      cgCtx.lineTo(pad + 448, pad + 672);
      cgCtx.lineTo(pad + 64, pad + 672);
      cgCtx.lineTo(pad + 34, pad + 636);
      cgCtx.quadraticCurveTo(pad + 82, pad + 346, pad + 34, pad + 74);
      cgCtx.closePath();
    };
    cgCtx.clearRect(0, 0, cgW, cgH);
    cgCtx.save();
    // Wide outer golden aura + vivid tight inner rim following the exact concave card edge
    cgCtx.shadowColor = 'rgba(253, 224, 71, 1)';
    cgCtx.shadowBlur = 72;
    cgCtx.fillStyle = 'rgba(253, 224, 71, 1)';
    for (let i = 0; i < 4; i++) {
      traceConcaveSilhouette();
      cgCtx.fill();
    }
    cgCtx.shadowBlur = 26;
    cgCtx.strokeStyle = 'rgba(254, 240, 138, 1)';
    cgCtx.lineWidth = 18;
    traceConcaveSilhouette();
    cgCtx.stroke();
    // Punch out only the inner card body so the bright feathered halo wraps cleanly outside the curve
    cgCtx.shadowBlur = 0;
    cgCtx.globalCompositeOperation = 'destination-out';
    traceConcaveSilhouette();
    cgCtx.fill();
    cgCtx.restore();
    this.cardGlowTex = new THREE.CanvasTexture(cgCanvas);
    this.cardGlowTex.colorSpace = THREE.SRGBColorSpace;

    // Invisible clickable hit pads + vivid multi-layer additive glow overlays right over the mat markings
    for (const side of ['BOTTOM', 'TOP'] as const) {
      const isTop = side === 'TOP';
      for (const c of ALL_CIRCLES) {
        const pos = getCirclePosition(c, isTop);
        const padGeo = new THREE.PlaneGeometry(CARD_WIDTH + 0.28, CARD_HEIGHT + 0.28);
        const padMat = new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const pad = new THREE.Mesh(padGeo, padMat);
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(pos.x, 0.01, pos.z);
        pad.userData = { kind: 'CIRCLE', side, circleId: c };
        this.matGroup.add(pad);
        this.circlePads.set(`${side}:${c}`, pad);

        const isVc = c === 'VC';
        const exactMatSize = isVc ? CARD_WIDTH * 1.62 : CARD_WIDTH * 1.46;

        // Static mat circle plane (hidden automatically whenever this circle's highlight is active)
        const baseGeo = new THREE.PlaneGeometry(exactMatSize, exactMatSize);
        const baseMat = new THREE.MeshBasicMaterial({
          map: isVc ? this.vcRingTex : this.rgRingTex,
          color: '#ffffff',
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        });
        const baseCircle = new THREE.Mesh(baseGeo, baseMat);
        baseCircle.rotation.x = -Math.PI / 2;
        baseCircle.rotation.z = isTop ? Math.PI : 0;
        baseCircle.position.set(pos.x, 0.008, pos.z);
        this.matGroup.add(baseCircle);
        this.baseCirclePlanes.set(`${side}:${c}`, baseCircle);

        const glowGroup = new THREE.Group();
        glowGroup.position.set(pos.x, 0.014, pos.z);
        glowGroup.visible = false;

        // Layer 1: Brightened radial aura halo slightly larger than the rune circle
        const auraGeo = new THREE.PlaneGeometry(exactMatSize * 1.14, exactMatSize * 1.14);
        const auraMat = new THREE.MeshBasicMaterial({
          map: bloomTex,
          color: isVc ? '#dc2626' : '#10b981',
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        });
        const aura = new THREE.Mesh(auraGeo, auraMat);
        aura.rotation.x = -Math.PI / 2;
        aura.userData = { isAura: true, baseColor: isVc ? '#dc2626' : '#10b981' };
        glowGroup.add(aura);

        // Layer 2: Single razor-sharp mat rune marking (no double-stacked offset ghosting)
        const ringGeo = new THREE.PlaneGeometry(exactMatSize, exactMatSize);
        const ringMat = new THREE.MeshBasicMaterial({
          map: isVc ? this.vcRingTex : this.rgRingTex,
          color: '#ffffff',
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.rotation.z = isTop ? Math.PI : 0;
        ring.position.y = 0.002;
        glowGroup.add(ring);

        this.matGroup.add(glowGroup);
        this.circleRings.set(`${side}:${c}`, glowGroup);
      }

      const dropPos = getDropPosition(0, isTop);
      const dropPadGeo = new THREE.PlaneGeometry(CARD_WIDTH + 0.36, CARD_HEIGHT + 0.36);
      const dropPadMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const dropPad = new THREE.Mesh(dropPadGeo, dropPadMat);
      dropPad.rotation.x = -Math.PI / 2;
      dropPad.position.set(dropPos.x, 0.01, dropPos.z);
      dropPad.userData = { kind: 'DROP', side };
      this.matGroup.add(dropPad);
      this.dropPads.push(dropPad);
    }
  }

  public playEventEffects(events: GameEvent[], state: GameState): void {
    this.markSceneDirty(true);
    const viewing: PlayerId =
      this.fixedPerspective ?? (state.prompt ? state.prompt.playerId : state.activePlayer);

    const justPlacedIds = new Set<string>();
    for (const ev of events) {
      if (ev.type === 'CARD_RODE' || ev.type === 'UNIT_CALLED') {
        const cid = String(ev.payload.cardInstanceId ?? '');
        if (cid) justPlacedIds.add(cid);
      }
    }
    const powerPopupCounts = new Map<string, number>();
    const fieldScale = this.isPortraitViewport() ? 1.08 : 1.1;

    const enqueueFieldPowerPopup = (targetId: string, amount: number) => {
      if (amount <= 0) return;
      const card = state.cards[targetId];
      if (!card || !card.circleId || (card.zone !== 'VC' && card.zone !== 'RC')) return;
      const isTop = card.ownerId !== viewing;
      const pos = getCirclePosition(card.circleId, isTop);
      const soulLift =
        card.circleId === 'VC' ? state.players[card.ownerId].soul.length * 0.014 : 0;
      const cardTopY = pos.y + soulLift + 0.03 + CARD_THICKNESS / 2;
      const count = powerPopupCounts.get(targetId) ?? 0;
      powerPopupCounts.set(targetId, count + 1);
      const baseDelay = justPlacedIds.has(targetId) ? 0.48 : 0;
      this.spawnPowerGainPopup(
        pos.x,
        cardTopY,
        pos.z,
        amount,
        baseDelay + count * 0.15,
        fieldScale,
        card.orientation === 'REST',
        isTop
      );
    };

    let seenStandUp = false;
    for (const ev of events) {
      if (ev.type === 'MODIFIER_ADDED') {
        if (ev.payload.stat === 'POWER') {
          const amount = Number(ev.payload.value ?? 0);
          const targetId = String(ev.payload.targetId ?? '');
          if (targetId && amount > 0) {
            enqueueFieldPowerPopup(targetId, amount);
            this.announcedPowerGain.set(
              targetId,
              (this.announcedPowerGain.get(targetId) ?? 0) + amount
            );
          }
        }
        continue;
      }
      if (ev.type === 'UNIT_BOOSTED') {
        const attackerId = String(ev.payload.attackerId ?? '');
        const boosterId = String(ev.payload.boosterId ?? '');
        if (attackerId && boosterId && state.cards[boosterId] && this.latestRegistry[state.cards[boosterId].cardDefId]) {
          const boostPwr = getEffectiveStats(state, this.latestRegistry, boosterId).power;
          if (boostPwr > 0) {
            enqueueFieldPowerPopup(attackerId, boostPwr);
          }
        }
        continue;
      }
      if (ev.type === 'STAND_UP_VANGUARD') {
        seenStandUp = true;
        const standUpStartMs = performance.now();
        for (const pid of ['P1', 'P2'] as PlayerId[]) {
          const vgId = state.players[pid].circles.VC;
          if (vgId) {
            this.pendingStandUpCardIds.set(vgId, standUpStartMs);
          }
          const isTop = pid !== viewing;
          const pos = getCirclePosition('VC', isTop);
          // Fire the Vanguard rune burst at the exact 2.4s mark when both Vanguards land face-up
          this.spawnCircleBurst(pos.x, pos.z, true, isTop, 0, standUpStartMs + 2400);
        }
        continue;
      }
      if (seenStandUp && ev.type === 'CARD_DRAWN') {
        const cid = String(ev.payload.cardInstanceId ?? '');
        if (cid) this.pendingPostStandUpDrawIds.add(cid);
      }
      if (
        ev.type === 'DRIVE_CHECKED' ||
        ev.type === 'DAMAGE_CHECKED' ||
        ev.type === 'CARD_DRAWN'
      ) {
        const cid = String(ev.payload.cardInstanceId ?? '');
        if (cid) {
          if (ev.type !== 'CARD_DRAWN') this.revealedCardIds.add(cid);
          if (!this.revealOrder.includes(cid)) this.revealOrder.push(cid);
        }
      }
      if (ev.type === 'TRIGGER_ACTIVATED' && ev.playerId) {
        const isTop = ev.playerId !== viewing;
        const pos = getCirclePosition('VC', isTop);
        const soulLift = state.players[ev.playerId].soul.length * 0.014;
        const cardTopY = pos.y + soulLift + 0.03 + CARD_THICKNESS / 2 + 0.006;
        const trig = String(ev.payload.triggerType ?? '');
        const color =
          trig === 'CRITICAL'
            ? '#facc15'
            : trig === 'HEAL'
              ? '#4ade80'
              : trig === 'STAND'
                ? '#38bdf8'
                : '#f97316';
        this.spawnPulseRing(pos.x, cardTopY, pos.z, color, 1.3);
      } else if (ev.type === 'CARD_RODE' && ev.playerId) {
        const isTop = ev.playerId !== viewing;
        const pos = getCirclePosition('VC', isTop);
        // Trigger burst right as the ridden card lands on VC (~0.50s flight time)
        this.spawnCircleBurst(pos.x, pos.z, true, isTop, 0.48);
      } else if (ev.type === 'UNIT_CALLED' && ev.playerId) {
        const isTop = ev.playerId !== viewing;
        const circleId = ev.payload.circleId as CircleId | undefined;
        if (circleId) {
          const pos = getCirclePosition(circleId, isTop);
          // Trigger burst right as the called card lands on the RC circle (~0.50s flight time)
          this.spawnCircleBurst(pos.x, pos.z, circleId === 'VC', isTop, 0.48);
        }
      } else if (ev.type === 'ABILITY_ACTIVATED' && Boolean(ev.payload.isLimitBreak)) {
        const srcId = String(ev.payload.sourceInstanceId ?? '');
        const srcCard = state.cards[srcId];
        const ownerId = srcCard?.ownerId ?? ev.playerId;
        const circleId = (srcCard?.circleId ?? 'VC') as CircleId;
        if (ownerId) {
          const isTop = ownerId !== viewing;
          const pos = getCirclePosition(circleId, isTop);
          const soulLift =
            circleId === 'VC' ? state.players[ownerId].soul.length * 0.014 : 0;
          const cardTopY = pos.y + soulLift + 0.03 + CARD_THICKNESS / 2 + 0.02;
          this.spawnLimitBreakRune(pos.x, cardTopY, pos.z, isTop);
        }
      } else if (ev.type === 'ATTACK_DECLARED') {
        const atkId = String(ev.payload.attackerId ?? '');
        const atkCard = state.cards[atkId];
        const atkCircle =
          (state.battle?.attackerId === atkId ? state.battle.attackerCircle : null) ??
          atkCard?.circleId ??
          null;
        if (atkCard && atkCircle) {
          const start = getCirclePosition(atkCircle, atkCard.ownerId !== viewing);
          const rawTargetIds = Array.isArray(ev.payload.targetIds) && ev.payload.targetIds.length > 0
            ? ev.payload.targetIds.map((id) => String(id))
            : state.battle?.attackerId === atkId && state.battle.allTargets && state.battle.allTargets.length > 0
              ? state.battle.allTargets.map((t) => t.targetId)
              : [String(ev.payload.targetId ?? '')];
          const ends: Array<{ x: number; y: number; z: number }> = [];
          for (const tgtId of rawTargetIds) {
            if (!tgtId) continue;
            const tgtCard = state.cards[tgtId];
            const tgtCircle =
              state.battle?.allTargets?.find((t) => t.targetId === tgtId)?.targetCircle ??
              (state.battle?.targetId === tgtId ? state.battle.targetCircle : null) ??
              tgtCard?.circleId ??
              null;
            if (tgtCard && tgtCircle) {
              ends.push(getCirclePosition(tgtCircle, tgtCard.ownerId !== viewing));
            }
          }
          if (ends.length > 0) {
            this.spawnAttackArrows(start, ends);
          }
        }
      } else if (ev.type === 'ATTACK_HIT') {
        this.triggerScreenShake(0.17, 0.28);
        const tgtId = String(ev.payload.targetId ?? '');
        const tgt = state.cards[tgtId];
        const tgtCircle =
          tgt?.circleId ??
          (state.battle?.targetId === tgtId ? state.battle.targetCircle : null);
        if (tgt && tgtCircle) {
          const pos = getCirclePosition(tgtCircle, tgt.ownerId !== viewing);
          const soulLift =
            tgtCircle === 'VC' ? state.players[tgt.ownerId].soul.length * 0.014 : 0;
          const cardTopY = pos.y + soulLift + 0.03 + CARD_THICKNESS / 2 + 0.006;
          this.spawnPulseRing(pos.x, cardTopY, pos.z, '#ef4444', 0.9);
        } else {
          const entry = this.cardEntries.get(tgtId);
          if (entry && entry.mesh.parent === this.matGroup) {
            this.spawnPulseRing(
              entry.mesh.position.x,
              entry.mesh.position.y + CARD_THICKNESS / 2 + 0.006,
              entry.mesh.position.z,
              '#ef4444',
              0.9
            );
          }
        }
      } else if (ev.type === 'UNIT_RETIRED' && Boolean(ev.payload.byOpponent)) {
        this.triggerScreenShake(0.17, 0.28);
      } else if (ev.type === 'GUARD_CALLED' || ev.type === 'INTERCEPTED') {
        const cid = String(ev.payload.cardInstanceId ?? '');
        const guards = state.battle?.guardIds ?? [];
        const idx = cid ? guards.indexOf(cid) : -1;
        const pos =
          idx >= 0 ? getGuardPosition(idx, guards.length) : { x: 0, y: 0.1, z: 0 };
        this.spawnPulseRing(
          pos.x,
          pos.y + CARD_THICKNESS / 2 + 0.006,
          pos.z,
          '#60a5fa',
          0.75
        );
      }
    }
  }

  private spawnPowerGainPopup(
    x: number,
    y: number,
    z: number,
    amount: number,
    delay = 0,
    cardScale = 1,
    isRested = false,
    isTopOwner = false
  ): void {
    const tex = getPowerGainTexture(amount, this.maxAnisotropy);
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const sprite = new THREE.Sprite(mat);
    const width = CARD_WIDTH * 1.55 * cardScale;
    const height = width * (128 / 440);
    sprite.scale.set(width, height, 1);

    // Anchor start at the card's power box and end at the top edge of the card
    this.matGroup.updateMatrixWorld();
    const localCam = this.matGroup.worldToLocal(this._tmpLocalCam.copy(this.camera.position));
    const pwrZ = isRested
      ? z + CARD_WIDTH * 0.4 * cardScale
      : z + (isTopOwner ? 0.41 : 0.38) * CARD_HEIGHT * cardScale;
    const pwrAnchor = this._tmpPwrAnchor.set(x, y, pwrZ);
    const pwrRay = this._tmpRay.copy(localCam).sub(pwrAnchor).normalize();
    sprite.position.copy(pwrAnchor).addScaledVector(pwrRay, 0.25);

    const topZ = isRested
      ? z - CARD_WIDTH * 0.45 * cardScale
      : z - 0.46 * CARD_HEIGHT * cardScale;
    const topAnchor = this._tmpGrdAnchor.set(x, y, topZ);
    const topRay = this._tmpRay.copy(localCam).sub(topAnchor).normalize();
    const endX = topAnchor.x + topRay.x * 0.25;
    const endY = topAnchor.y + topRay.y * 0.25;
    const endZ = topAnchor.z + topRay.z * 0.25;

    const startX = sprite.position.x;
    const startY = sprite.position.y;
    const startZ = sprite.position.z;
    sprite.renderOrder = 35;
    sprite.visible = delay <= 0;
    setObjectLayer(sprite, LAYER_HEX_OVERLAY);
    sprite.userData = {
      isPowerGain: true,
      startX,
      startY,
      startZ,
      riseX: endX - startX,
      riseY: endY - startY,
      riseZ: endZ - startZ,
    };

    this.matGroup.add(sprite);
    this.pulseRings.push({ mesh: sprite, age: 0, maxAge: 0.8, delay });
  }

  private spawnTriggerIconBurst(
    spotPos: THREE.Vector3,
    spotRot: THREE.Euler,
    triggerType: string,
    cardInstanceId: string,
    delay: number
  ): void {
    const iconTex = this.triggerIconTextures.get(triggerType);
    if (!iconTex) return;

    const color =
      triggerType === 'CRITICAL'
        ? '#ffe100'
        : triggerType === 'HEAL'
          ? '#00ff66'
          : triggerType === 'STAND'
            ? '#00d4ff'
            : '#ff3b1f';

    const group = new THREE.Group();
    // Anchor directly over the card's top-right printed Trigger icon in the card's rotated local space
    const cornerOffset = new THREE.Vector3(
      0.328 * CARD_WIDTH * 1.62,
      0.12,
      -0.401 * CARD_HEIGHT * 1.62
    ).applyEuler(spotRot);
    group.position.copy(spotPos).add(cornerOffset);
    group.visible = delay <= 0;
    group.userData = { isTriggerBurst: true, triggerType, cardInstanceId };

    // 1. Vanguard ZERO-style 360° Starburst Light Beams (primary cross + 45° diagonals + fine rays)
    const raySpecs: { angle: number; bw: number; bh: number; op: number; isCore: boolean; spin?: boolean }[] = [
      // Primary vertical & horizontal cross beams
      { angle: 0, bw: 1.35, bh: 22, op: 0.9, isCore: false },
      { angle: Math.PI / 2, bw: 1.35, bh: 22, op: 0.9, isCore: false },
      { angle: 0, bw: 0.58, bh: 22, op: 1.0, isCore: false },
      { angle: Math.PI / 2, bw: 0.58, bh: 22, op: 1.0, isCore: false },
      { angle: 0, bw: 0.22, bh: 22, op: 1.0, isCore: true },
      { angle: Math.PI / 2, bw: 0.22, bh: 22, op: 1.0, isCore: true },
      // Bold 45° & 135° diagonal rays
      { angle: Math.PI / 4, bw: 0.95, bh: 20, op: 0.85, isCore: false },
      { angle: (3 * Math.PI) / 4, bw: 0.95, bh: 20, op: 0.85, isCore: false },
      { angle: Math.PI / 4, bw: 0.4, bh: 20, op: 0.95, isCore: false },
      { angle: (3 * Math.PI) / 4, bw: 0.4, bh: 20, op: 0.95, isCore: false },
      { angle: Math.PI / 4, bw: 0.16, bh: 20, op: 0.95, isCore: true },
      { angle: (3 * Math.PI) / 4, bw: 0.16, bh: 20, op: 0.95, isCore: true },
      // Secondary 22.5° / 67.5° / 112.5° / 157.5° shimmer rays filling all directions
      { angle: Math.PI / 8, bw: 0.44, bh: 17, op: 0.72, isCore: false, spin: true },
      { angle: (3 * Math.PI) / 8, bw: 0.44, bh: 17, op: 0.72, isCore: false, spin: true },
      { angle: (5 * Math.PI) / 8, bw: 0.44, bh: 17, op: 0.72, isCore: false, spin: true },
      { angle: (7 * Math.PI) / 8, bw: 0.44, bh: 17, op: 0.72, isCore: false, spin: true },
      { angle: Math.PI / 8, bw: 0.12, bh: 15, op: 0.8, isCore: true, spin: true },
      { angle: (3 * Math.PI) / 8, bw: 0.12, bh: 15, op: 0.8, isCore: true, spin: true },
      { angle: (5 * Math.PI) / 8, bw: 0.12, bh: 15, op: 0.8, isCore: true, spin: true },
      { angle: (7 * Math.PI) / 8, bw: 0.12, bh: 15, op: 0.8, isCore: true, spin: true },
    ];
    for (const ray of raySpecs) {
      const beamMat = new THREE.SpriteMaterial({
        map: this.bloomTex,
        color: ray.isCore ? '#ffffff' : color,
        transparent: true,
        opacity: ray.op,
        rotation: ray.angle,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      const beam = new THREE.Sprite(beamMat);
      beam.scale.set(ray.bw, ray.bh, 1);
      beam.renderOrder = 29;
      beam.userData = { isFlare: true, baseOp: ray.op, spin: !!ray.spin };
      group.add(beam);
    }

    // 2. Double-layered vivid radial bloom halo behind the trigger icon
    for (const [size, op, isInner] of [
      [3.0, 0.88, false],
      [1.75, 0.92, true],
    ] as const) {
      const haloMat = new THREE.SpriteMaterial({
        map: this.bloomTex,
        color: isInner ? '#fff7cc' : color,
        transparent: true,
        opacity: op,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(size, size, 1);
      halo.renderOrder = 30;
      halo.userData = { isAura: true, baseOp: op };
      group.add(halo);
    }

    // 3. Flying golden/trigger spark shards radiating outward from the icon
    const shardCount = 10;
    for (let i = 0; i < shardCount; i++) {
      const angle = (Math.PI * 2 * i) / shardCount + (i % 2) * 0.18;
      const speed = 1.9 + (i % 3) * 0.65;
      const shardGeo = new THREE.PlaneGeometry(0.24, 0.42);
      const shardMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#fef08a' : color,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
        fog: false,
      });
      const shard = new THREE.Mesh(shardGeo, shardMat);
      shard.rotation.z = angle;
      shard.renderOrder = 30;
      shard.userData = {
        isShard: true,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55,
        vz: Math.sin(angle) * speed * 0.85,
      };
      group.add(shard);
    }

    // 4. Huge, 100% upright camera-facing 3D Trigger Icon sprite preserving exact natural aspect ratio
    const iconMat = new THREE.SpriteMaterial({
      map: iconTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const iconSprite = new THREE.Sprite(iconMat);
    const img = iconTex.image as HTMLImageElement | undefined;
    const natAspect =
      img && img.naturalWidth > 0 && img.naturalHeight > 0
        ? img.naturalWidth / img.naturalHeight
        : img && img.width > 0 && img.height > 0
          ? img.width / img.height
          : 1;
    const iconH = 1.42;
    iconSprite.scale.set(iconH * natAspect, iconH, 1);
    iconSprite.renderOrder = 32;
    iconSprite.userData = { isTriggerIcon: true };
    group.add(iconSprite);

    setObjectLayer(group, LAYER_TRIGGER_OVERLAY);
    this.matGroup.add(group);
    this.pulseRings.push({ mesh: group, age: 0, maxAge: 1.55, delay });
  }

  private spawnCircleBurst(
    x: number,
    z: number,
    isVc: boolean,
    isTop: boolean,
    delay = 0,
    triggerAtMs?: number
  ): void {
    const exactMatSize = isVc ? CARD_WIDTH * 1.62 : CARD_WIDTH * 1.46;
    const group = new THREE.Group();
    group.position.set(x, 0.08, z);
    group.visible = delay <= 0 && triggerAtMs === undefined;
    group.userData = { isCircleBurst: true };

    // Radiant radial bloom aura matching the mat circle glow
    const auraGeo = new THREE.PlaneGeometry(exactMatSize * 1.32, exactMatSize * 1.32);
    const auraMat = new THREE.MeshBasicMaterial({
      map: this.bloomTex,
      color: isVc ? '#ff3b5c' : '#22ff88',
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const aura = new THREE.Mesh(auraGeo, auraMat);
    aura.rotation.x = -Math.PI / 2;
    aura.renderOrder = 12;
    aura.userData = { isAura: true };
    group.add(aura);

    // Double-stacked additive rune markings for a bright, punchy landing burst
    for (const scaleMult of [1.0, 1.05]) {
      const geo = new THREE.PlaneGeometry(exactMatSize * scaleMult, exactMatSize * scaleMult);
      const mat = new THREE.MeshBasicMaterial({
        map: isVc ? this.vcRingTex : this.rgRingTex,
        color: '#ffffff',
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = isTop ? Math.PI : 0;
      mesh.position.y = scaleMult > 1 ? 0.004 : 0.002;
      mesh.renderOrder = 13;
      group.add(mesh);
    }

    this.matGroup.add(group);
    this.pulseRings.push({ mesh: group, age: 0, maxAge: 0.74, delay, triggerAtMs });
  }

  private spawnLimitBreakRune(x: number, y: number, z: number, isTop: boolean): void {
    const runeSize = CARD_WIDTH * 1.68;
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.visible = true;
    group.userData = { isLimitBreakRune: true };

    // Radiant Limit Break radial bloom aura directly over the card
    const auraGeo = new THREE.PlaneGeometry(runeSize * 1.38, runeSize * 1.38);
    const auraMat = new THREE.MeshBasicMaterial({
      map: this.bloomTex,
      color: '#ff4d2e',
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const aura = new THREE.Mesh(auraGeo, auraMat);
    aura.rotation.x = -Math.PI / 2;
    aura.renderOrder = 24;
    aura.userData = { isAura: true };
    group.add(aura);

    // Double-stacked additive Vanguard magic circle rune spinning on top of the card
    for (const scaleMult of [1.0, 1.08]) {
      const geo = new THREE.PlaneGeometry(runeSize * scaleMult, runeSize * scaleMult);
      const mat = new THREE.MeshBasicMaterial({
        map: this.vcRingTex,
        color: scaleMult > 1 ? '#ffd166' : '#ffffff',
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = isTop ? Math.PI : 0;
      mesh.position.y = scaleMult > 1 ? 0.006 : 0.003;
      mesh.renderOrder = 25;
      group.add(mesh);
    }

    this.matGroup.add(group);
    this.pulseRings.push({ mesh: group, age: 0, maxAge: 1.15 });
  }

  private triggerScreenShake(intensity = 0.17, duration = 0.28): void {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDuration = duration;
    this.shakeRemaining = duration;
    this.shakeSeed = Math.random() * 100;
  }

  private spawnPulseRing(
    x: number,
    y: number,
    z: number,
    color: string,
    maxAge: number
  ): void {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.userData = { isPulseShockwave: true };

    const brightTint = new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.35);

    // 1. Subtle quick radial impact flash (starts tight inside the card)
    const flashGeo = new THREE.PlaneGeometry(2.7, 2.7);
    const flashMat = new THREE.MeshBasicMaterial({
      map: this.bloomTex,
      color,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.rotation.x = -Math.PI / 2;
    flash.position.y = 0.001;
    flash.scale.set(0.18, 0.18, 1);
    flash.renderOrder = 22;
    flash.userData = { role: 'flash' };
    group.add(flash);

    // 2. Primary feathered luminous shockwave ring (starts small at card center)
    const primaryGeo = new THREE.PlaneGeometry(2.2, 2.2);
    const primaryMat = new THREE.MeshBasicMaterial({
      map: this.shockwaveRingTex,
      color,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const primary = new THREE.Mesh(primaryGeo, primaryMat);
    primary.rotation.x = -Math.PI / 2;
    primary.position.y = 0.002;
    primary.scale.set(0.14, 0.14, 1);
    primary.renderOrder = 23;
    primary.userData = { role: 'primaryRing' };
    group.add(primary);

    // 3. Crisp white-hot inner crest that quickly cools into pure color
    const coreGeo = new THREE.PlaneGeometry(2.16, 2.16);
    const coreMat = new THREE.MeshBasicMaterial({
      map: this.shockwaveRingTex,
      color: '#ffffff',
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.rotation.x = -Math.PI / 2;
    core.position.y = 0.003;
    core.scale.set(0.13, 0.13, 1);
    core.renderOrder = 23;
    core.userData = { role: 'coreRing' };
    group.add(core);

    // 4. Secondary delayed trailing ripple
    const trailGeo = new THREE.PlaneGeometry(1.96, 1.96);
    const trailMat = new THREE.MeshBasicMaterial({
      map: this.shockwaveRingTex,
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const trail = new THREE.Mesh(trailGeo, trailMat);
    trail.rotation.x = -Math.PI / 2;
    trail.position.y = 0.0015;
    trail.scale.set(0.12, 0.12, 1);
    trail.renderOrder = 23;
    trail.userData = { role: 'trailRing' };
    group.add(trail);

    // 5. Counter-rotating segmented Vanguard-style arcane energy arcs
    const arcGeo = new THREE.PlaneGeometry(2.15, 2.15);
    const arcMat = new THREE.MeshBasicMaterial({
      map: this.energyArcTex,
      color: brightTint,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const arc = new THREE.Mesh(arcGeo, arcMat);
    arc.rotation.x = -Math.PI / 2;
    arc.rotation.z = Math.random() * Math.PI * 2;
    arc.position.y = 0.004;
    arc.scale.set(0.14, 0.14, 1);
    arc.renderOrder = 24;
    arc.userData = { role: 'arcRing' };
    group.add(arc);

    const innerArcGeo = new THREE.PlaneGeometry(1.55, 1.55);
    const innerArcMat = new THREE.MeshBasicMaterial({
      map: this.energyArcTex,
      color,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const innerArc = new THREE.Mesh(innerArcGeo, innerArcMat);
    innerArc.rotation.x = -Math.PI / 2;
    innerArc.rotation.z = arc.rotation.z + Math.PI / 4;
    innerArc.position.y = 0.0045;
    innerArc.scale.set(0.12, 0.12, 1);
    innerArc.renderOrder = 24;
    innerArc.userData = { role: 'innerArcRing' };
    group.add(innerArc);

    // 6. Radiating energy sparks flying outward from the card center
    const sparkCount = 12;
    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (i % 2) * 0.16;
      const startR = 0.12 + (i % 3) * 0.06;
      const sparkGeo = new THREE.PlaneGeometry(0.14, 0.54);
      const sparkMat = new THREE.MeshBasicMaterial({
        map: this.bloomTex,
        color: i % 2 === 0 ? brightTint : color,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      });
      const spark = new THREE.Mesh(sparkGeo, sparkMat);
      spark.rotation.x = -Math.PI / 2;
      spark.rotation.z = -angle + Math.PI / 2;
      spark.position.set(Math.cos(angle) * startR, 0.005, Math.sin(angle) * startR);
      spark.scale.set(0.6, 0.45, 1);
      spark.renderOrder = 24;
      spark.userData = {
        role: 'spark',
        angle,
        startR,
        travel: 2.05 + (i % 4) * 0.4,
      };
      group.add(spark);
    }

    this.matGroup.add(group);
    this.pulseRings.push({ mesh: group, age: 0, maxAge: maxAge * 0.68 });
  }

  private getOppRevealEuler(): THREE.Euler {
    // Spin -120 deg in-plane (Trigger icon at bottom-right) then tilt +36 deg around world X directly toward the player
    const qSpin = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      -(2 * Math.PI) / 3
    );
    const qTilt = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(1, 0, 0),
      Math.PI * 0.2
    );
    return new THREE.Euler().setFromQuaternion(qTilt.multiply(qSpin), 'XYZ');
  }

  public syncState(
    state: GameState,
    registry: Record<string, CardDefinition>,
    selection: Scene3DSelection,
    fixedPerspective: PlayerId | null = null
  ): void {
    this.markSceneDirty(true);
    this.latestState = state;
    this.latestRegistry = registry;
    this.latestSelection = selection;
    this.fixedPerspective = fixedPerspective;

    const viewing: PlayerId =
      fixedPerspective ?? (state.prompt ? state.prompt.playerId : state.activePlayer);
    const opp: PlayerId = opponentOf(viewing);

    const isHealDamagePrompt =
      !selection.suppressDamageFocus &&
      state.prompt?.type === 'TRIGGER_EFFECT_TARGET' &&
      state.prompt.triggerType === 'HEAL' &&
      state.prompt.playerId === viewing;
    this.focusDamageZone = isHealDamagePrompt;
    this.focusDamageCount = state.players[viewing].damage.length;

    // Update circle pad highlights
    this.updateCircleHighlights(state, viewing, opp, selection);

    // Compute desired transform for every card instance
    const desired = new Map<string, CardTransform>();

    const placePlayer = (pid: PlayerId, isTop: boolean) => {
      const p = state.players[pid];

      // Deck (always oriented facing the player)
      p.deck.forEach((id, i) => {
        const pos = getDeckPosition(p.deck.length - 1 - i, isTop);
        desired.set(id, {
          position: pos,
          rotation: { x: 0, y: 0, z: Math.PI }, // face down
        });
      });

      // Drop (always oriented facing the player)
      p.drop.forEach((id, i) => {
        const pos = getDropPosition(i, isTop);
        desired.set(id, {
          position: pos,
          rotation: { x: 0, y: 0, z: 0 },
        });
      });

      // Soul (stacked right underneath VC, facing the player & rotating sideways when VC rests)
      const vcPos = getCirclePosition('VC', isTop);
      const vcCard = p.circles.VC ? state.cards[p.circles.VC] : null;
      const vcRestRot = vcCard && vcCard.orientation === 'REST' ? -Math.PI / 2 : 0;
      p.soul.forEach((id, i) => {
        desired.set(id, {
          position: {
            x: vcPos.x + (vcRestRot !== 0 ? -0.05 : 0),
            y: 0.015 + i * 0.01,
            z: vcPos.z + (vcRestRot === 0 ? 0.06 : 0),
          },
          rotation: { x: 0, y: vcRestRot, z: 0 },
        });
      });

      // Damage Zone (horizontal cards facing outward; face-down if Counter Blasted)
      // During Heal Trigger selection, spread viewing player's damage cards cleanly so every card is easy to tap
      p.damage.forEach((id, i) => {
        const card = state.cards[id];
        const basePos = getDamagePosition(i, isTop);
        const pos =
          !isTop && isHealDamagePrompt
            ? { x: basePos.x, y: 0.05 + i * 0.018, z: 0.72 + i * 0.72 }
            : basePos;
        desired.set(id, {
          position: pos,
          rotation: {
            x: 0,
            y: isTop ? -Math.PI / 2 : Math.PI / 2,
            z: card.faceUp ? 0 : Math.PI,
          },
        });
      });

      // Field Circles (VC & RCs)
      const prompt = state.prompt;
      for (const c of ALL_CIRCLES) {
        const id = p.circles[c];
        if (!id) continue;
        const card = state.cards[id];
        const pos = getCirclePosition(c, isTop);
        const soulLift = c === 'VC' ? p.soul.length * 0.014 : 0;
        const targetLift = !isTop && selection.selectedMoveCircle === c ? 0.12 : 0;
        const restRot = card.orientation === 'REST' ? -Math.PI / 2 : 0;
        const fieldScale = this.isPortraitViewport() ? 1.08 : 1.1;
        desired.set(id, {
          position: { x: pos.x, y: pos.y + soulLift + targetLift + 0.03, z: pos.z },
          rotation: {
            x: 0,
            y: restRot,
            z: card.faceUp ? 0 : Math.PI,
          },
          scale: fieldScale,
        });
      }

      // Hand: stays tucked slightly cut off at the bottom initially (including Redraw/Ride/Main/Battle);
      // raises into full view when hovered, actively selecting redraw cards, Guarding, or Discarding
      const needsHandForPrompt =
        !!prompt &&
        prompt.playerId === viewing &&
        (prompt.type === 'GUARD_ACTION' ||
          (prompt.type === 'CHOOSE_CARD' &&
            prompt.validCardIds.some((cid) => state.players[viewing].hand.includes(cid))));
      const isPortrait = this.isPortraitViewport();
      const expandBottomHand =
        isPortrait ||
        this.isHandZoneHovered ||
        this.hoveredCardId !== null ||
        selection.redrawSelection.size > 0 ||
        needsHandForPrompt;

      const orderedHand = !isTop
        ? [...p.hand].sort((a, b) => {
            const da = selection.disabledHandCardIds?.has(a) ? 1 : 0;
            const db = selection.disabledHandCardIds?.has(b) ? 1 : 0;
            if (da !== db) return da - db; // playable cards on left, unplayable cards grouped on right
            const defA = getCardDef(registry, state.cards[a]);
            const defB = getCardDef(registry, state.cards[b]);
            if (defA.grade !== defB.grade) return defA.grade - defB.grade;
            if (defA.basePower !== defB.basePower) return defB.basePower - defA.basePower;
            return defA.name.localeCompare(defB.name);
          })
        : p.hand;

      orderedHand.forEach((id, i) => {
        const isHovered = !isTop && this.hoveredCardId === id;
        const isSelected =
          !isTop &&
          (selection.selectedHandCardId === id ||
            selection.redrawSelection.has(id) ||
            !!selection.guardSelection?.has(id) ||
            !!selection.chooseCardSelection?.has(id));
        const handTf = getHandTransform(
          i,
          orderedHand.length,
          isTop,
          isHovered,
          isSelected,
          !!selection.revealOpponentHand,
          expandBottomHand
        );
        if (isTop && isPortrait) {
          // Camera-space anchored opponent hand: well in front of playmat (d=5.5) so it never clips
          const h = this.container.clientHeight || 800;
          const d = 5.5;
          const halfH = d * Math.tan((this.camera.fov * Math.PI) / 360);
          const halfW = halfH * this.camera.aspect;
          const camForward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
          const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
          const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);

          const reveal = !!selection.revealOpponentHand;
          const targetCardW = Math.min(halfW * (reveal ? 0.42 : 0.34), 0.78);
          const cardScale = targetCardW / CARD_WIDTH;
          const maxSpan = halfW * 2 * (reveal ? 0.88 : 0.66) - targetCardW;
          const spacing =
            orderedHand.length <= 1
              ? 0
              : Math.min(targetCardW * 0.92, Math.max(0, maxSpan) / (orderedHand.length - 1));
          const centered = i - (orderedHand.length - 1) / 2;

          const topNdcY = reveal ? 0.56 : 1 - (26 / h) * 2;
          const baseDepth = d - i * 0.015;
          const pos = this.camera.position
            .clone()
            .addScaledVector(camForward, baseDepth)
            .addScaledVector(camUp, topNdcY * halfH)
            .addScaledVector(camRight, centered * spacing);

          const pitch = Math.atan2(
            this.camera.position.y,
            this.camera.position.z - 0.65
          );
          handTf.position = { x: pos.x, y: pos.y, z: pos.z };
          handTf.rotation = {
            x: Math.PI / 2 - pitch,
            y: 0,
            z: reveal ? 0 : Math.PI,
          };
          handTf.scale = cardScale;
        } else if (isTop) {
          handTf.position.y += this.viewTuning.oppHandY;
          handTf.position.z += this.viewTuning.oppHandZ;
          handTf.rotation.x += (this.viewTuning.oppHandTiltX * Math.PI) / 180;
          handTf.scale = (handTf.scale ?? 1) * this.viewTuning.oppHandScale;
        } else if (isPortrait) {
          // Camera-space anchored landing spot matching the 2D hand overlay (d=5.5 stays cleanly above the playmat)
          const h = this.container.clientHeight || 800;
          const d = 5.5;
          const halfH = d * Math.tan((this.camera.fov * Math.PI) / 360);
          const halfW = halfH * this.camera.aspect;
          const camForward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
          const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
          const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);

          const baseCardW = Math.min(halfW * 0.528, 0.96);
          const baseScale = baseCardW / CARD_WIDTH;
          const cardScale = isSelected ? baseScale * 1.08 : baseScale;
          const maxSpan = halfW * 2 * 0.88 - baseCardW;
          const spacing =
            orderedHand.length <= 1
              ? 0
              : Math.min(baseCardW * 0.96, Math.max(0, maxSpan) / (orderedHand.length - 1));
          const centered = i - (orderedHand.length - 1) / 2;

          const bottomBarPx = 118;
          const cardHeightWorld = CARD_HEIGHT * baseScale;
          const cardHalfNdcY = (cardHeightWorld * 0.5) / halfH;
          const bottomEdgeNdcY = -1 + (bottomBarPx / h) * 2;
          const liftNdcY = isSelected ? (22 / h) * 2 : 0;
          const centerNdcY = bottomEdgeNdcY + cardHalfNdcY + liftNdcY;

          // Expose exact top-of-hand pixel height only when 3D bottom hand is visible
          if (i === 0 && !selection.hideBottom3DHand) {
            const handHeightPx = (cardHeightWorld / (2 * halfH)) * h;
            const handTopPx = Math.round(bottomBarPx + handHeightPx + 10);
            document.documentElement.style.setProperty('--mobile-hand-top', `${handTopPx}px`);
          }

          const baseDepth = d - i * 0.015 - (isSelected ? 0.12 : 0);
          const pos = this.camera.position
            .clone()
            .addScaledVector(camForward, baseDepth)
            .addScaledVector(camUp, centerNdcY * halfH)
            .addScaledVector(camRight, centered * spacing);

          const pitch = Math.atan2(
            this.camera.position.y,
            this.camera.position.z - 0.85
          );
          handTf.position = { x: pos.x, y: pos.y, z: pos.z };
          handTf.rotation = { x: Math.PI / 2 - pitch, y: 0, z: 0 };
          handTf.scale = cardScale;
        } else {
          handTf.position.y += this.viewTuning.myHandY;
          handTf.position.z += this.viewTuning.myHandZ;
          handTf.rotation.x += (this.viewTuning.myHandTiltX * Math.PI) / 180;
          handTf.scale = (handTf.scale ?? 1) * this.viewTuning.myHandScale;
        }
        desired.set(id, handTf);
      });
    };

    placePlayer(viewing, false);
    placePlayer(opp, true);

    // Guardian Circle (cards placed horizontally, scaled cleanly into the center lane)
    if (state.battle) {
      const guards = state.battle.guardIds;
      guards.forEach((id, i) => {
        const pos = getGuardPosition(i, guards.length);
        desired.set(id, {
          position: pos,
          rotation: { x: 0, y: -Math.PI / 2, z: 0 },
          scale: GUARD_CARD_SCALE,
        });
      });
    }

    // Trigger Zone: keep Damage Check Trigger card displayed in the angled spotlight while resolving
    const isPortraitNow = this.isPortraitViewport();
    for (const [id, inst] of Object.entries(state.cards)) {
      if (inst.zone !== 'TRIGGER') continue;
      const isOppCard = inst.ownerId !== viewing;
      const oppRevealEuler = isOppCard ? this.getOppRevealEuler() : null;
      desired.set(id, {
        position: isPortraitNow
          ? isOppCard
            ? { x: -0.75, y: 2.35, z: -0.3 }
            : { x: 0.75, y: 2.35, z: 1.0 }
          : isOppCard
            ? { x: -2.0, y: 2.15, z: -0.55 }
            : { x: 2.0, y: 2.15, z: 2.15 },
        rotation: oppRevealEuler
          ? { x: oppRevealEuler.x, y: oppRevealEuler.y, z: oppRevealEuler.z }
          : { x: Math.PI * 0.14, y: Math.PI / 3, z: 0 },
        scale: 1.62,
      });
    }

    // Track sequential stagger index so cards taken from deck animate strictly ONE BY ONE,
    // and track Guardian cards moving to Drop so they wait until opponent's Drive Check finishes!
    const pendingDeckReveals: {
      id: string;
      entry: CardMeshEntry;
      inst: GameState['cards'][string];
      nextPos: THREE.Vector3;
      nextRot: THREE.Euler;
      nextScale: number;
    }[] = [];
    const pendingGuardToDrop: CardMeshEntry[] = [];
    const pendingSoulToDrop: { entry: CardMeshEntry; dropIndex: number }[] = [];

    // Precompute active battle totals so Attacker & Defender cards display live clash stats on-card
    const activeBattle = state.battle;
    let battleTotalAtk = 0;
    let battleShieldSum = 0;
    let battleTotalDef = 0;
    let battleIsNullified = false;
    let battleIsGuarded = false;
    if (activeBattle) {
      const bAtkStats = getEffectiveStats(state, registry, activeBattle.attackerId);
      const bBoostPwr = activeBattle.boosterId
        ? getEffectiveStats(state, registry, activeBattle.boosterId).power
        : 0;
      const bTgtStats = getEffectiveStats(state, registry, activeBattle.targetId);
      battleShieldSum =
        activeBattle.guardIds.reduce(
          (sum, gid) => sum + getEffectiveStats(state, registry, gid).shield,
          0
        ) + (selection.stagedShield ?? 0);
      battleTotalAtk = bAtkStats.power + bBoostPwr;
      battleTotalDef = bTgtStats.power + battleShieldSum;
      battleIsNullified = bTgtStats.cannotHit || !!selection.stagedHasPG;
      battleIsGuarded = battleIsNullified || battleTotalDef > battleTotalAtk;
    }

    // Create/update meshes for all card instances
    for (const [id, inst] of Object.entries(state.cards)) {
      const def = getCardDef(registry, inst);
      const stats = getEffectiveStats(state, registry, id);
      const ownerState = state.players[inst.ownerId];
      const isFieldUnit = (inst.zone === 'VC' || inst.zone === 'RC') && inst.faceUp;
      const isRestedUnit = isFieldUnit && inst.orientation === 'REST';
      const isTopOwner = inst.ownerId !== viewing;
      const isBuriedUnderCard =
        inst.zone === 'SOUL' ||
        (inst.zone === 'DROP' && ownerState.drop[ownerState.drop.length - 1] !== id);
      const isMyGuardStep =
        state.prompt?.type === 'GUARD_ACTION' &&
        state.prompt.playerId === inst.ownerId &&
        inst.ownerId === viewing;
      const renderMode: CardRenderMode =
        inst.zone === 'GC'
          ? 'HAND_GUARD'
          : inst.zone === 'HAND'
            ? isMyGuardStep
              ? 'HAND_GUARD'
              : 'HAND'
            : isFieldUnit || isBuriedUnderCard
              ? 'FIELD_ART_ONLY'
              : 'FIELD';

      let battleInfo: PowerBadgeBattleInfo | undefined;
      let displayPower = stats.power;
      if (isFieldUnit && activeBattle) {
        if (id === activeBattle.attackerId) {
          displayPower = battleTotalAtk;
          battleInfo = { role: 'ATTACKER' };
        } else if (id === activeBattle.targetId) {
          displayPower = battleTotalDef;
          battleInfo = {
            role: 'DEFENDER',
            addedShield: battleShieldSum,
            isNullified: battleIsNullified,
            isGuarded: battleIsGuarded,
          };
        }
      }

      const hasCritBadge = isFieldUnit && stats.critical > 1;
      const texKey = `${def.id}:${stats.power}:${stats.critical}:${renderMode}`;
      const badgeKey = `${stats.grade}:${displayPower}:${stats.critical}:${def.basePower}:${battleInfo?.role ?? 'NONE'}:${battleInfo?.addedShield ?? 0}:${battleInfo?.isNullified ? 1 : 0}:${battleInfo?.isGuarded ? 1 : 0}`;

      let entry = this.cardEntries.get(id);
      if (!entry) {
        const frontTex = getCardFrontTexture(
          def,
          stats.power,
          stats.critical,
          this.maxAnisotropy,
          renderMode
        );
        const frontMat = new THREE.MeshBasicMaterial({
          map: frontTex,
          transparent: true,
          alphaTest: 0.12,
          fog: false,
          shadowSide: THREE.FrontSide,
        });
        const materials = [
          this.edgeMaterial,
          this.edgeMaterial,
          frontMat,
          this.backMaterial,
          this.edgeMaterial,
          this.edgeMaterial,
        ];
        const mesh = new THREE.Mesh(this.cardGeometry, materials);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { kind: 'CARD', instanceId: id };
        const initialParent = inst.zone === 'HAND' ? this.scene : this.matGroup;
        initialParent.add(mesh);

        // Golden feathered concave-silhouette halo child matching the 2D hand drop-shadow
        const selGlowGeo = new THREE.PlaneGeometry(
          CARD_WIDTH * ((512 + 208) / 512),
          CARD_HEIGHT * ((746 + 208) / 746)
        );
        const selGlowMat = new THREE.MeshBasicMaterial({
          map: this.cardGlowTex,
          transparent: true,
          opacity: 1,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        });
        const selectionGlow = new THREE.Mesh(selGlowGeo, selGlowMat);
        selectionGlow.rotation.x = -Math.PI / 2;
        selectionGlow.position.y = -0.016;
        selectionGlow.visible = false;
        mesh.add(selectionGlow);

        // Camera-facing upright billboard sprites for field unit Power & Grade badges
        const pwrTex = getPowerBadgeTexture(
          def,
          displayPower,
          stats.critical,
          this.maxAnisotropy,
          battleInfo
        );
        const pwrMat = new THREE.SpriteMaterial({
          map: pwrTex,
          transparent: true,
          fog: false,
          depthWrite: false,
        });
        const powerSprite = new THREE.Sprite(pwrMat);
        const pwrW = CARD_WIDTH * 0.846;
        const pwrImg = pwrTex.image as HTMLCanvasElement | undefined;
        const pwrWScale = pwrImg?.width ? pwrImg.width / 396 : 1;
        const pwrHScale = pwrImg?.height ? pwrImg.height / 116 : 1;
        powerSprite.scale.set(pwrW * pwrWScale, pwrW * (116 / 396) * pwrHScale, 1);
        powerSprite.renderOrder = 10;
        powerSprite.visible = isFieldUnit;
        this.matGroup.add(powerSprite);

        const grdMat = new THREE.SpriteMaterial({
          map: getGradeBadgeTexture(stats.grade, this.maxAnisotropy),
          transparent: true,
          fog: false,
          depthWrite: false,
        });
        const gradeSprite = new THREE.Sprite(grdMat);
        const grdW = CARD_WIDTH * 0.324;
        gradeSprite.scale.set(grdW, grdW * (160 / 168), 1);
        gradeSprite.renderOrder = 11;
        gradeSprite.visible = isFieldUnit;
        this.matGroup.add(gradeSprite);

        const tf = desired.get(id);
        const startPos = tf
          ? new THREE.Vector3(tf.position.x, tf.position.y, tf.position.z)
          : new THREE.Vector3(0, -5, 0);
        const startRot = tf
          ? new THREE.Euler(tf.rotation.x, tf.rotation.y, tf.rotation.z)
          : new THREE.Euler();
        const initScale = tf?.scale ?? 1;

        mesh.position.copy(startPos);
        mesh.rotation.copy(startRot);
        mesh.scale.setScalar(initScale);

        entry = {
          mesh,
          selectionGlow,
          powerSprite,
          gradeSprite,
          showBadges: isFieldUnit,
          isRested: isRestedUnit,
          isTopOwner,
          hasCritBadge,
          lastBadgeKey: badgeKey,
          startPos: startPos.clone(),
          targetPos: startPos.clone(),
          startRot: startRot.clone(),
          targetRot: startRot.clone(),
          startScale: initScale,
          targetScale: initScale,
          startDelay: 0,
          animElapsed: 1,
          animDuration: 0.9,
          arcHeight: 0,
          queue: [],
          lastZone: inst.zone,
          lastFieldPower: isFieldUnit ? stats.power : null,
          lastTextureKey: texKey,
        };
        this.cardEntries.set(id, entry);
      } else {
        if (
          isFieldUnit &&
          entry.lastFieldPower !== null &&
          state.eventSeq >= this.lastEventSeq
        ) {
          const rawDiff = stats.power - entry.lastFieldPower;
          const announced = this.announcedPowerGain.get(id) ?? 0;
          const unannouncedGain = rawDiff - announced;
          if (unannouncedGain > 0 && inst.circleId) {
            const pos = getCirclePosition(inst.circleId, isTopOwner);
            const soulLift =
              inst.circleId === 'VC' ? ownerState.soul.length * 0.014 : 0;
            const cardTopY = pos.y + soulLift + 0.03 + CARD_THICKNESS / 2;
            const fScale = this.isPortraitViewport() ? 1.08 : 1.1;
            this.spawnPowerGainPopup(
              pos.x,
              cardTopY,
              pos.z,
              unannouncedGain,
              0,
              fScale,
              inst.orientation === 'REST',
              isTopOwner
            );
          }
        }
        entry.lastFieldPower = isFieldUnit ? stats.power : null;

        if (entry.lastTextureKey !== texKey) {
          const mats = entry.mesh.material as THREE.Material[];
          const frontMat = mats[2] as THREE.MeshBasicMaterial;
          const nextTex = getCardFrontTexture(
            def,
            stats.power,
            stats.critical,
            this.maxAnisotropy,
            renderMode
          );
          frontMat.map = nextTex;
          frontMat.needsUpdate = true;
          entry.lastTextureKey = texKey;
        }
        if (entry.lastBadgeKey !== badgeKey) {
          entry.powerSprite.material.map = getPowerBadgeTexture(
            def,
            displayPower,
            stats.critical,
            this.maxAnisotropy,
            battleInfo
          );
          entry.powerSprite.material.needsUpdate = true;
          entry.gradeSprite.material.map = getGradeBadgeTexture(
            stats.grade,
            this.maxAnisotropy
          );
          entry.gradeSprite.material.needsUpdate = true;
          entry.lastBadgeKey = badgeKey;
        }
        entry.showBadges = isFieldUnit;
        entry.isRested = isRestedUnit;
        entry.isTopOwner = isTopOwner;
        entry.hasCritBadge = hasCritBadge;
      }

      if (!inst.faceUp && (entry.standUpStartTimeMs !== undefined || entry.hideBadgesUntilLand)) {
        entry.standUpStartTimeMs = undefined;
        entry.hideBadgesUntilLand = false;
      }

      const badgesVisible = entry.showBadges && !entry.hideBadgesUntilLand;
      entry.powerSprite.visible = badgesVisible;
      entry.gradeSprite.visible = badgesVisible;

      // Show golden selection glow on clicked/selected field units, selected 3D hand cards,
      // and a pulsing fade-in/out glow on field units with an activatable ACT skill
      const isSelectedField =
        isFieldUnit &&
        !isTopOwner &&
        !!inst.circleId &&
        (selection.selectedAttackerCircle === inst.circleId ||
          selection.selectedMoveCircle === inst.circleId ||
          !!selection.interceptSelection?.has(inst.circleId));
      const isPlayableActField =
        isFieldUnit &&
        !isTopOwner &&
        !!inst.circleId &&
        !!selection.playableActCircles?.includes(inst.circleId);
      const isPlayableActDamage =
        inst.zone === 'DAMAGE' &&
        !isTopOwner &&
        !!selection.playableDamageActIds?.includes(id);
      const isPlayableActDropTop =
        inst.zone === 'DROP' &&
        !isTopOwner &&
        !!selection.hasPlayableDropAct &&
        ownerState.drop[ownerState.drop.length - 1] === id;
      const activePrompt = selection.suppressDamageFocus ? null : state.prompt;
      const isPromptTargetCard =
        !!activePrompt &&
        activePrompt.playerId === viewing &&
        (((activePrompt.type === 'TRIGGER_POWER_TARGET' ||
          activePrompt.type === 'TRIGGER_EFFECT_TARGET') &&
          activePrompt.validTargetIds.includes(id)) ||
          (activePrompt.type === 'CHOOSE_CARD' &&
            isFieldUnit &&
            activePrompt.validCardIds.includes(id)));
      const isSelectedHand =
        inst.zone === 'HAND' &&
        !isTopOwner &&
        (selection.selectedHandCardId === id ||
          selection.redrawSelection.has(id) ||
          !!selection.guardSelection?.has(id) ||
          !!selection.chooseCardSelection?.has(id));
      const isSolidGlow =
        isSelectedField || isSelectedHand || !!selection.chooseCardSelection?.has(id);
      const isPulseGlow =
        isPlayableActField || isPlayableActDamage || isPlayableActDropTop || isPromptTargetCard;
      entry.selectionGlow.visible = isSolidGlow || isPulseGlow;
      entry.selectionGlow.position.y = inst.faceUp ? -0.016 : 0.016;
      entry.pulseSelectionGlow = isPulseGlow && !isSolidGlow;
      if (!entry.pulseSelectionGlow) {
        (entry.selectionGlow.material as THREE.MeshBasicMaterial).opacity = 1;
      }

      // Board cards live in matGroup so they move & tilt with the mat; hand cards stay in scene space
      const desiredParent = inst.zone === 'HAND' ? this.scene : this.matGroup;
      if (entry.mesh.parent !== desiredParent) {
        this.matGroup.updateMatrixWorld(true);
        desiredParent.attach(entry.mesh);
      }

      // Disable shadows on floating hand cards so they never cast dark rectangles onto the playmat
      const onTable = inst.zone !== 'HAND';
      entry.mesh.castShadow = onTable;
      entry.mesh.receiveShadow = onTable;

      // Grey out & make semi-transparent any unplayable hand card (e.g. Grade > VG during Ride/Main/Guard)
      const isDisabledHand =
        inst.zone === 'HAND' &&
        inst.ownerId === viewing &&
        !!selection.disabledHandCardIds?.has(id);
      const mats = entry.mesh.material as THREE.Material[];
      const frontMat = mats[2] as THREE.MeshBasicMaterial;
      if (isDisabledHand) {
        frontMat.color.set('#5a6478');
        frontMat.opacity = 0.52;
      } else {
        frontMat.color.set('#ffffff');
        frontMat.opacity = 1;
      }

      // Guardian Circle cards render on top of all board cards and Power/Grade boxes
      const gcIdx =
        inst.zone === 'GC' && activeBattle ? activeBattle.guardIds.indexOf(id) : -1;
      if (gcIdx >= 0) {
        entry.mesh.renderOrder = 15 + gcIdx;
        frontMat.depthTest = false;
      } else {
        entry.mesh.renderOrder = 0;
        frontMat.depthTest = true;
      }

      if (!entry.isTriggerReveal) {
        setObjectLayer(
          entry.mesh,
          inst.zone === 'HAND' ? LAYER_HAND_OVERLAY : LAYER_BOARD
        );
      }

      // Hide 3D hand meshes when portrait 2D hand overlay is active, during Heal Damage focus, or opponent hand is hidden
      const hideThisHandCard =
        inst.zone === 'HAND' &&
        (((!!selection.hideBottom3DHand || this.focusDamageZone || this.cameraPan !== 'CENTER') &&
          inst.ownerId === viewing) ||
          (!!selection.hideTop3DHand && inst.ownerId !== viewing));
      entry.mesh.visible = !hideThisHandCard;

      const tf = desired.get(id);
      if (tf) {
        const nextPos = new THREE.Vector3(tf.position.x, tf.position.y, tf.position.z);
        const nextRot = new THREE.Euler(tf.rotation.x, tf.rotation.y, tf.rotation.z);
        const nextScale = tf.scale ?? 1;
        const finalTarget =
          entry.queue.length > 0 ? entry.queue[entry.queue.length - 1] : null;
        const comparePos = finalTarget ? finalTarget.pos : entry.targetPos;
        const compareRot = finalTarget ? finalTarget.rot : entry.targetRot;
        const compareScale = finalTarget ? finalTarget.scale : entry.targetScale;

        const posDist = comparePos.distanceTo(nextPos);
        const yRotDist = Math.abs(compareRot.y - nextRot.y);
        const rotDist =
          Math.abs(compareRot.x - nextRot.x) +
          yRotDist +
          Math.abs(compareRot.z - nextRot.z);
        const scaleDist = Math.abs(compareScale - nextScale);

        const cameFromDeck = entry.lastZone === 'DECK' && inst.zone !== 'DECK';
        const isDriveOrDamageCheck =
          inst.zone === 'DAMAGE' || this.revealedCardIds.has(id);

        const standUpStartMs = this.pendingStandUpCardIds.get(id);
        if (standUpStartMs !== undefined) {
          this.pendingStandUpCardIds.delete(id);
          entry.startPos.copy(entry.mesh.position);
          entry.startRot.copy(entry.mesh.rotation);
          entry.startScale = entry.mesh.scale.x;
          entry.targetPos.copy(nextPos);
          entry.targetRot.copy(nextRot);
          entry.targetScale = nextScale;
          entry.startDelay = 0;
          entry.animElapsed = 0;
          entry.animDuration = 0.5;
          entry.arcHeight = 0.65;
          entry.queue = [];
          entry.standUpStartTimeMs = standUpStartMs;
          entry.hideBadgesUntilLand = true;
          entry.playMoveSoundOnStart = false;
          entry.playLandSound = inst.ownerId === viewing;
          entry.playLandIsVanguard = true;
          entry.powerSprite.visible = false;
          entry.gradeSprite.visible = false;
        } else if (entry.standUpStartTimeMs !== undefined) {
          // Keep the Stand Up flip clock intact if another syncState runs before 2.4s
          entry.targetPos.copy(nextPos);
          entry.targetRot.copy(nextRot);
          entry.targetScale = nextScale;
        } else if (cameFromDeck && isDriveOrDamageCheck) {
          pendingDeckReveals.push({ id, entry, inst, nextPos, nextRot, nextScale });
        } else if (cameFromDeck && inst.zone === 'HAND') {
          // Direct Deck -> Hand draw (Draw Phase / Redraw / Draw effect): fast, snappy glide!
          const isPostStandUpDraw = this.pendingPostStandUpDrawIds.delete(id);
          entry.startPos.copy(entry.mesh.position);
          entry.startRot.copy(entry.mesh.rotation);
          entry.startScale = entry.mesh.scale.x;
          entry.targetPos.copy(nextPos);
          entry.targetRot.copy(nextRot);
          entry.targetScale = nextScale;
          entry.startDelay = isPostStandUpDraw ? 2.55 : 0;
          entry.playMoveSoundOnStart = isPostStandUpDraw;
          if (!isPostStandUpDraw) {
            this.callbacks.onCardMove?.();
          }
          entry.animElapsed = 0;
          entry.animDuration = 0.5;
          entry.arcHeight = 0.5;
          entry.queue = [];
        } else if (posDist > 0.01 || rotDist > 0.01 || scaleDist > 0.01) {
          if (entry.queue.length > 0) {
            // Update only the final destination if a reveal showcase is already playing
            const last = entry.queue[entry.queue.length - 1];
            last.pos.copy(nextPos);
            last.rot.copy(nextRot);
            last.scale = nextScale;
          } else {
            entry.startPos.copy(entry.mesh.position);
            entry.startRot.copy(entry.mesh.rotation);
            entry.startScale = entry.mesh.scale.x;
            entry.targetPos.copy(nextPos);
            entry.targetRot.copy(nextRot);
            entry.targetScale = nextScale;
            entry.startDelay = 0;
            entry.animElapsed = 0;

            if (entry.lastZone === 'GC' && inst.zone === 'DROP') {
              pendingGuardToDrop.push(entry);
            }
            const isSoulToDrop = entry.lastZone === 'SOUL' && inst.zone === 'DROP';
            if (isSoulToDrop) {
              pendingSoulToDrop.push({
                entry,
                dropIndex: state.players[inst.ownerId].drop.indexOf(id),
              });
              entry.playMoveSoundOnStart = true;
            }
            const isPlacingOnField =
              (inst.zone === 'VC' || inst.zone === 'RC' || inst.zone === 'GC') &&
              entry.lastZone !== null &&
              entry.lastZone !== inst.zone;
            if (isPlacingOnField) {
              entry.playLandSound = true;
              entry.playLandIsVanguard = inst.zone === 'VC';
            }
            const isFieldSlide =
              (entry.lastZone === 'RC' || entry.lastZone === 'VC') &&
              (inst.zone === 'RC' || inst.zone === 'VC' || inst.zone === 'SOUL');
            const isZoneChange = entry.lastZone !== null && entry.lastZone !== inst.zone;
            const isFieldRotateInPlace =
              (inst.zone === 'RC' || inst.zone === 'VC') &&
              entry.lastZone === inst.zone &&
              inst.orientation === 'REST' &&
              posDist <= 0.05 &&
              yRotDist > 0.4;
            if (isFieldRotateInPlace) {
              this.callbacks.onCardRotate?.();
            } else if (!isSoulToDrop && (isZoneChange || (isFieldSlide && posDist > 0.05))) {
              this.callbacks.onCardMove?.();
            }
            if (inst.zone === 'HAND' && entry.lastZone === 'HAND') {
              // Snappy, smooth slide-up / slide-down for hand hover & opponent hand toggle
              entry.animDuration = 0.24;
              entry.arcHeight = 0;
            } else if (isFieldSlide) {
              // Flat, smooth 0.5s slide across the mat when moving/swapping Rear-guards or moving to Soul
              entry.animDuration = 0.5;
              entry.arcHeight = 0;
            } else if (posDist > 1.0) {
              entry.animDuration = 0.5;
              entry.arcHeight = Math.min(1.6, 0.45 + posDist * 0.16);
            } else if (rotDist > 0.4) {
              entry.animDuration = 0.5;
              entry.arcHeight = 0.2;
            } else {
              entry.animDuration = 0.24;
              entry.arcHeight = 0;
            }
          }
        }
        const isActivelyRevealing =
          (cameFromDeck && isDriveOrDamageCheck) ||
          (entry.hideAfterAnim && (entry.queue.length > 0 || entry.animElapsed < entry.animDuration));
        entry.lastZone = inst.zone;
        entry.mesh.visible = !hideThisHandCard || !!isActivelyRevealing;
      } else {
        entry.lastZone = inst.zone;
        entry.mesh.visible = false;
      }
    }

    // Sort simultaneous deck reveals in exact chronological event order (Drive Checks -> Damage Checks)
    // and stagger them strictly ONE BY ONE!
    if (pendingDeckReveals.length > 0) {
      pendingDeckReveals.sort((a, b) => {
        const ia = this.revealOrder.indexOf(a.id);
        const ib = this.revealOrder.indexOf(b.id);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });

      let cumulativeDelay = 0;
      const portraitSpot = this.isPortraitViewport();
      pendingDeckReveals.forEach(({ id, entry, inst, nextPos, nextRot, nextScale }) => {
        const isOppCard = inst.ownerId !== viewing;
        const def = getCardDef(registry, inst);
        const hasTrigger = !!def.triggerType;
        const hideWhenDone =
          inst.zone === 'HAND' &&
          ((!!selection.hideBottom3DHand && inst.ownerId === viewing) ||
            (!!selection.hideTop3DHand && inst.ownerId !== viewing));

        // Keep reveal spotlight prominently elevated & closer to the camera so Trigger cards pop
        this.matGroup.updateMatrixWorld(true);
        const matSpotPos = portraitSpot
          ? isOppCard
            ? new THREE.Vector3(-0.75, 2.35, -0.3)
            : new THREE.Vector3(0.75, 2.35, 1.0)
          : isOppCard
            ? new THREE.Vector3(-2.0, 2.15, -0.55)
            : new THREE.Vector3(2.0, 2.15, 2.15);
        entry.mesh.visible = true;
        entry.hideAfterAnim = hideWhenDone;
        entry.isTriggerReveal = true;
        setObjectLayer(
          entry.mesh,
          cumulativeDelay <= 0 ? LAYER_TRIGGER_OVERLAY : LAYER_BOARD
        );
        const isSceneParent = entry.mesh.parent === this.scene;
        const spotPos = isSceneParent
          ? this.matGroup.localToWorld(matSpotPos.clone())
          : matSpotPos.clone();
        // Player reveal: tilted toward camera (+25 deg X) with +60 deg Y turn.
        // Opponent reveal: -120 deg in-plane spin (Trigger icon at bottom-right) then +36 deg world-X tilt toward you.
        const baseSpotRot = isOppCard
          ? this.getOppRevealEuler()
          : new THREE.Euler(Math.PI * 0.14, Math.PI / 3, 0);
        const spotRot = isSceneParent
          ? new THREE.Euler(
              baseSpotRot.x + this.matGroup.rotation.x,
              baseSpotRot.y,
              baseSpotRot.z
            )
          : baseSpotRot;

        const flipDur = 0.5;
        const holdDur = hasTrigger ? 1.3 : 0.3;

        entry.startPos.copy(entry.mesh.position);
        entry.startRot.copy(entry.mesh.rotation);
        entry.startScale = entry.mesh.scale.x;
        entry.targetPos.copy(spotPos);
        entry.targetRot.copy(spotRot);
        entry.targetScale = 1.62;
        entry.startDelay = cumulativeDelay;
        entry.playMoveSoundOnStart = true;
        entry.animElapsed = 0;
        entry.animDuration = flipDur;
        entry.arcHeight = 0.75;
        entry.queue = [
          // Hold in spotlight (longer if Trigger so icon flash/zoom/fade plays before moving!)
          {
            pos: spotPos.clone(),
            rot: spotRot.clone(),
            scale: 1.62,
            duration: holdDur,
            arcHeight: 0,
          },
          // Smooth 0.5s glide to final destination (Damage Zone / Hand)
          {
            pos: nextPos.clone(),
            rot: nextRot.clone(),
            scale: nextScale,
            duration: 0.5,
            arcHeight: 0.5,
            playMoveSound: true,
          },
        ];

        if (def.triggerType) {
          // Flash, zoom out & fade the official Trigger icon right on top of the card before it moves!
          this.spawnTriggerIconBurst(matSpotPos, baseSpotRot, def.triggerType, id, cumulativeDelay + flipDur - 0.04);
        }

        cumulativeDelay += flipDur + holdDur + 0.35;
        this.revealedCardIds.delete(id);
      });

      // Wait until the opponent's Drive/Damage Check spotlight finishes before moving Guardian cards to Drop!
      if (pendingGuardToDrop.length > 0) {
        const guardDropDelay = cumulativeDelay + 0.15;
        for (const gEntry of pendingGuardToDrop) {
          gEntry.startDelay = guardDropDelay;
          gEntry.animDuration = 0.5;
          gEntry.arcHeight = 0.5;
        }
      }
    }
    // Stagger Soul Blast cards leaving Soul -> Drop one by one, each with its own card move sound
    if (pendingSoulToDrop.length > 0) {
      pendingSoulToDrop.sort((a, b) => a.dropIndex - b.dropIndex);
      pendingSoulToDrop.forEach(({ entry }, idx) => {
        entry.startDelay = idx * 0.22;
        entry.animDuration = 0.42;
        entry.arcHeight = 0.65;
        entry.playMoveSoundOnStart = true;
      });
    }

    this.revealOrder = [];
    this.announcedPowerGain.clear();
    this.lastEventSeq = state.eventSeq;

    // Sync Vanguard Dear Days–style battle clash power hexagons on attacker & all defenders
    this.syncBattleClashHexes(
      state,
      registry,
      viewing,
      battleTotalAtk,
      battleTotalDef,
      battleIsNullified
    );

    if (this.enableHolograms) {
      this.updateHolograms(state, registry, desired);
    }
  }

  private updateHolograms(
    state: GameState,
    registry: Record<string, CardDefinition>,
    desired: Map<string, CardTransform>
  ): void {
    const activeIds = new Set<string>();

    for (const [id, inst] of Object.entries(state.cards)) {
      // Project 3D cutout hologram on top of field units (VC & RC) that have a transparent cutout
      if ((inst.zone !== 'VC' && inst.zone !== 'RC') || !inst.faceUp) continue;
      const def = getCardDef(registry, inst);
      if (!def.cutoutUrl) continue;
      const tf = desired.get(id);
      if (!tf) continue;

      activeIds.add(id);
      const isVc = inst.zone === 'VC';
      const holoColor = isVc ? '#f59e0b' : '#38bdf8';
      const popW = isVc ? 1.58 : 1.24;
      const popH = isVc ? 2.22 : 1.74;

      let holo = this.holoEntries.get(id);
      if (!holo) {
        const group = new THREE.Group();

        // Upright character cutout hologram standing cleanly above the original card
        const standeeGeo = new THREE.PlaneGeometry(popW, popH);
        const standeeMat = new THREE.MeshBasicMaterial({
          map: getHologramCutoutTexture(def.cutoutUrl, this.maxAnisotropy),
          transparent: true,
          alphaTest: 0.08,
          side: THREE.DoubleSide,
          opacity: 0.94,
          depthWrite: false,
        });
        const standee = new THREE.Mesh(standeeGeo, standeeMat);
        standee.rotation.x = -0.32;
        standee.position.set(0, popH * 0.44, 0.12);
        group.add(standee);

        // Subtle base glow ring hugging the VC circle
        const ringGeo = new THREE.RingGeometry(0.72, 0.82, 36);
        const ringMat = new THREE.MeshBasicMaterial({
          color: holoColor,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;
        group.add(ring);

        const beamGeo = new THREE.CircleGeometry(0.6, 24);
        const beamMat = new THREE.MeshBasicMaterial({
          color: holoColor,
          transparent: true,
          opacity: 0.08,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.rotation.x = -Math.PI / 2;
        beam.position.y = 0.015;
        group.add(beam);

        group.position.set(tf.position.x, tf.position.y, tf.position.z);
        group.scale.set(0.01, 0.01, 0.01);
        this.scene.add(group);

        holo = {
          group,
          standee,
          ring,
          beam,
          baseY: popH * 0.44,
          phase: (this.holoEntries.size * 1.37) % (Math.PI * 2),
          targetOpacity: 1,
          currentScale: 0.01,
          targetScale: 1,
          active: true,
        };
        this.holoEntries.set(id, holo);
      }

      holo.group.position.set(tf.position.x, tf.position.y, tf.position.z);
      holo.active = true;
      holo.targetScale = 1;
      holo.targetOpacity = inst.orientation === 'REST' ? 0.58 : 1;
      holo.group.visible = true;
    }

    // Smoothly dematerialize holograms for cards that left the field
    for (const [id, holo] of this.holoEntries.entries()) {
      if (!activeIds.has(id)) {
        holo.active = false;
        holo.targetScale = 0;
        holo.targetOpacity = 0;
      }
    }
  }

  private clearAttackArrow(): void {
    if (this.attackArrowGroup) {
      this.attackArrowGroup.parent?.remove(this.attackArrowGroup);
      this.attackArrowGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat.dispose();
          }
        } else if (obj instanceof THREE.Sprite) {
          obj.material.dispose();
        }
      });
      this.attackArrowGroup = null;
    }
    this.attackArrowStreams = [];
    this.attackArrowAge = 0;
  }

  private orientAlongCurve(
    obj: THREE.Object3D,
    tangent: THREE.Vector3,
    upRef = new THREE.Vector3(0, 1, 0)
  ): void {
    const forward = tangent.clone().normalize();
    const right = new THREE.Vector3().crossVectors(forward, upRef);
    if (right.lengthSq() < 1e-4) {
      right.set(1, 0, 0);
    } else {
      right.normalize();
    }
    const normal = new THREE.Vector3().crossVectors(right, forward).normalize();
    const basis = new THREE.Matrix4().makeBasis(right, forward, normal);
    obj.quaternion.setFromRotationMatrix(basis);
  }

  private spawnAttackArrows(
    start: { x: number; y: number; z: number },
    ends: Array<{ x: number; y: number; z: number }>
  ): void {
    this.clearAttackArrow();
    if (ends.length === 0) return;

    this.attackArrowAge = 0;

    const group = new THREE.Group();

    // Bold geometric block chevron matching Vanguard Dear Days (Yellow -> Orange -> Red)
    const makeBlockChevron = (halfW: number, height: number, thickness: number, pad = 0) => {
      const w = halfW + pad;
      const topY = height * 0.5 + pad;
      const sideTopY = topY - w * 0.72;
      const sideBotY = sideTopY - thickness - pad * 1.4;
      const innerPeakY = topY - thickness - pad * 1.4;
      const s = new THREE.Shape();
      s.moveTo(0, topY);
      s.lineTo(w, sideTopY);
      s.lineTo(w, sideBotY);
      s.lineTo(0, innerPeakY);
      s.lineTo(-w, sideBotY);
      s.lineTo(-w, sideTopY);
      s.closePath();
      return s;
    };

    const fillShape = makeBlockChevron(0.25, 0.44, 0.2, 0);
    const borderShape = makeBlockChevron(0.25, 0.44, 0.2, 0.024);
    const glowShape = makeBlockChevron(0.25, 0.44, 0.2, 0.062);

    // Slim glossy anime highlight along the leading V-edge of each chevron
    const makeTopHighlight = (halfW: number, height: number) => {
      const w = halfW * 0.85;
      const topY = height * 0.5 - 0.012;
      const sideTopY = topY - w * 0.72;
      const thick = 0.046;
      const s = new THREE.Shape();
      s.moveTo(0, topY);
      s.lineTo(w, sideTopY);
      s.lineTo(w, sideTopY - thick);
      s.lineTo(0, topY - thick);
      s.lineTo(-w, sideTopY - thick);
      s.lineTo(-w, sideTopY);
      s.closePath();
      return s;
    };
    const highlightShape = makeTopHighlight(0.25, 0.44);

    // 6 vibrant anime chevrons per target: Yellow -> Gold -> Orange -> Red-Orange -> Red -> Crimson
    const chevronColors = ['#fde047', '#facc15', '#fb923c', '#f97316', '#ef4444', '#dc2626'];
    const p1 = new THREE.Vector3(start.x, 0.3, start.z);
    for (let sIdx = 0; sIdx < ends.length; sIdx++) {
      const end = ends[sIdx];
      const p2 = new THREE.Vector3(end.x, 0.3, end.z);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      mid.y += 0.12;
      const curve = new THREE.QuadraticBezierCurve3(p1.clone(), mid, p2);
      const pulses: THREE.Group[] = [];

      for (let i = 0; i < chevronColors.length; i++) {
        const chevronGroup = new THREE.Group();
        const baseOrder = 25 + sIdx * 24 + i * 4;

        // 1. Soft luminous outer energy glow
        const glowGeo = new THREE.ShapeGeometry(glowShape);
        const glowMat = new THREE.MeshBasicMaterial({
          color: chevronColors[i],
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: false,
          fog: false,
        });
        const glowMesh = new THREE.Mesh(glowGeo, glowMat);
        glowMesh.position.z = -0.012;
        glowMesh.userData.baseOpacity = 0.38;
        glowMesh.renderOrder = baseOrder;
        chevronGroup.add(glowMesh);

        // 2. Crisp dark outline behind each chevron for sharp anime contrast
        const borderGeo = new THREE.ShapeGeometry(borderShape);
        const borderMat = new THREE.MeshBasicMaterial({
          color: '#0f172a',
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          depthWrite: false,
          depthTest: false,
          fog: false,
        });
        const borderMesh = new THREE.Mesh(borderGeo, borderMat);
        borderMesh.position.z = -0.006;
        borderMesh.userData.baseOpacity = 0.88;
        borderMesh.renderOrder = baseOrder + 1;
        chevronGroup.add(borderMesh);

        // 3. Beveled 3D solid anime chevron body
        const fillGeo = new THREE.ExtrudeGeometry(fillShape, {
          depth: 0.024,
          bevelEnabled: true,
          bevelThickness: 0.006,
          bevelSize: 0.006,
          bevelSegments: 1,
        });
        fillGeo.translate(0, 0, -0.012);
        const fillMat = new THREE.MeshBasicMaterial({
          color: chevronColors[i],
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: false,
          fog: false,
        });
        const fillMesh = new THREE.Mesh(fillGeo, fillMat);
        fillMesh.userData.baseOpacity = 0.98;
        fillMesh.renderOrder = baseOrder + 2;
        chevronGroup.add(fillMesh);

        // 4. Glossy white leading-edge cel highlight
        const hlGeo = new THREE.ShapeGeometry(highlightShape);
        const hlMat = new THREE.MeshBasicMaterial({
          color: '#ffffff',
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: false,
          fog: false,
        });
        const hlMesh = new THREE.Mesh(hlGeo, hlMat);
        hlMesh.position.z = 0.018;
        hlMesh.userData.baseOpacity = 0.72;
        hlMesh.renderOrder = baseOrder + 3;
        chevronGroup.add(hlMesh);

        chevronGroup.visible = false;
        group.add(chevronGroup);
        pulses.push(chevronGroup);
      }

      this.attackArrowStreams.push({ curve, pulses });
    }

    this.attackArrowGroup = group;
    this.matGroup.add(group);
  }

  private disposeBattleClashHex(hex: BattleClashHex | null): void {
    if (!hex) return;
    hex.sprite.parent?.remove(hex.sprite);
    hex.texture.dispose();
    hex.sprite.material.dispose();
  }

  private clearBattleClashHexes(): void {
    this.disposeBattleClashHex(this.battleAtkHex);
    for (const hex of this.battleDefHexes) {
      this.disposeBattleClashHex(hex);
    }
    this.battleAtkHex = null;
    this.battleDefHexes = [];
    this.activeBattleKey = null;
  }

  private createBattleClashHex(
    role: 'ATTACKER' | 'DEFENDER',
    pos: { x: number; y: number; z: number },
    targetPower: number,
    isNullified: boolean
  ): BattleClashHex {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 320;
    drawBattleClashHex(canvas, 0, role, isNullified);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.maxAnisotropy;

    const mat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(pos.x + 0.54, 0.44, pos.z + 0.24);
    sprite.scale.set(0.01, 0.01, 1);
    sprite.renderOrder = 34;
    setObjectLayer(sprite, LAYER_HEX_OVERLAY);
    this.matGroup.add(sprite);

    return {
      sprite,
      canvas,
      texture,
      role,
      currentPower: 0,
      startPower: 0,
      targetPower,
      rollElapsed: 0,
      rollDuration: 0.34,
      lastPaintedPower: 0,
      isNullified,
      lastPaintedNullified: isNullified,
      appearAge: 0,
      pulseAge: 1,
      closing: false,
      closeAge: 0,
    };
  }

  private syncBattleClashHexes(
    state: GameState,
    registry: Record<string, CardDefinition>,
    viewing: PlayerId,
    totalAtk: number,
    totalDef: number,
    isNullified: boolean
  ): void {
    const battle = state.battle;
    if (!battle) {
      if (this.battleAtkHex && !this.battleAtkHex.closing) {
        this.battleAtkHex.closing = true;
        this.battleAtkHex.closeAge = 0;
      }
      for (const hex of this.battleDefHexes) {
        if (!hex.closing) {
          hex.closing = true;
          hex.closeAge = 0;
        }
      }
      this.activeBattleKey = null;
      return;
    }

    const atkCard = state.cards[battle.attackerId];
    if (!atkCard) return;

    const targetSpecs: Array<{
      targetId: string;
      targetCircle: CircleId;
      pos: { x: number; y: number; z: number };
      defPower: number;
      nullified: boolean;
    }> = [];

    if (battle.allTargets && battle.allTargets.length > 1) {
      for (let i = 0; i < battle.allTargets.length; i++) {
        const entry = battle.allTargets[i];
        const tCard = state.cards[entry.targetId];
        if (!tCard) continue;
        const pos = getCirclePosition(entry.targetCircle, tCard.ownerId !== viewing);
        const tStats = getEffectiveStats(state, registry, entry.targetId);
        const activeGuards =
          battle.step === 'GUARD' && (battle.guardTargetIndex ?? 0) === i
            ? battle.guardIds
            : entry.guardIds;
        const guardShield = activeGuards.reduce(
          (sum, gId) => sum + getEffectiveStats(state, registry, gId).shield,
          0
        );
        targetSpecs.push({
          targetId: entry.targetId,
          targetCircle: entry.targetCircle,
          pos,
          defPower: tStats.power + guardShield,
          nullified: tStats.cannotHit,
        });
      }
    } else {
      const tgtCard = state.cards[battle.targetId];
      if (!tgtCard) return;
      targetSpecs.push({
        targetId: battle.targetId,
        targetCircle: battle.targetCircle,
        pos: getCirclePosition(battle.targetCircle, tgtCard.ownerId !== viewing),
        defPower: totalDef,
        nullified: isNullified,
      });
    }

    if (targetSpecs.length === 0) return;

    const atkPos = getCirclePosition(battle.attackerCircle, atkCard.ownerId !== viewing);
    const key = `${battle.attackerId}:${battle.attackerCircle}:${targetSpecs
      .map((t) => `${t.targetId}@${t.targetCircle}`)
      .join(',')}`;

    if (
      this.activeBattleKey !== key ||
      !this.battleAtkHex ||
      this.battleDefHexes.length !== targetSpecs.length
    ) {
      this.clearBattleClashHexes();
      this.activeBattleKey = key;
      this.battleAtkHex = this.createBattleClashHex('ATTACKER', atkPos, totalAtk, false);
      this.battleDefHexes = targetSpecs.map((t) =>
        this.createBattleClashHex('DEFENDER', t.pos, t.defPower, t.nullified)
      );
      this.callbacks.onBattleHexShow?.();
      return;
    }

    // Same active battle: keep positions synced and smoothly roll updated power values
    this.battleAtkHex.sprite.position.set(atkPos.x + 0.54, 0.44, atkPos.z + 0.24);
    this.battleAtkHex.closing = false;

    if (this.battleAtkHex.targetPower !== totalAtk) {
      this.battleAtkHex.startPower = this.battleAtkHex.currentPower;
      this.battleAtkHex.targetPower = totalAtk;
      this.battleAtkHex.rollElapsed = 0;
      this.battleAtkHex.rollDuration = 0.24;
      this.battleAtkHex.pulseAge = 0;
    }

    for (let i = 0; i < targetSpecs.length; i++) {
      const spec = targetSpecs[i];
      const defHex = this.battleDefHexes[i];
      defHex.sprite.position.set(spec.pos.x + 0.54, 0.44, spec.pos.z + 0.24);
      defHex.closing = false;
      if (defHex.targetPower !== spec.defPower || defHex.isNullified !== spec.nullified) {
        defHex.startPower = defHex.currentPower;
        defHex.targetPower = spec.defPower;
        defHex.isNullified = spec.nullified;
        defHex.rollElapsed = 0;
        defHex.rollDuration = 0.24;
        defHex.pulseAge = 0;
      }
    }
  }

  private updateCircleHighlights(
    state: GameState,
    viewing: PlayerId,
    opp: PlayerId,
    selection: Scene3DSelection
  ): void {
    const prompt = selection.suppressDamageFocus ? null : state.prompt;
    const validTargetIds =
      prompt?.type === 'TRIGGER_POWER_TARGET' ||
      (prompt?.type === 'TRIGGER_EFFECT_TARGET' && prompt.triggerType !== 'HEAL')
        ? prompt.validTargetIds
        : prompt?.type === 'CHOOSE_CARD'
          ? prompt.validCardIds
          : [];

    this.activeGlowRings.clear();

    const pairedMoveTarget: CircleId | null =
      selection.selectedMoveCircle === 'FL'
        ? 'BL'
        : selection.selectedMoveCircle === 'BL'
          ? 'FL'
          : selection.selectedMoveCircle === 'FR'
            ? 'BR'
            : selection.selectedMoveCircle === 'BR'
              ? 'FR'
              : null;

    const chooseCircles =
      prompt?.type === 'CHOOSE_CIRCLE' && prompt.playerId === viewing
        ? prompt.validCircles
        : [];

    const canRideSelectedOnVc =
      !!selection.selectedHandCardId &&
      canRideFromHand(state, this.latestRegistry, viewing, selection.selectedHandCardId);

    // Highlight all 5 Rear-guard circles with floating glowing green rune circles when calling a card from hand!
    const isCallingFromHand =
      !!selection.selectedHandCardId &&
      canCallFromHand(state, this.latestRegistry, viewing, selection.selectedHandCardId);

    // Highlight opponent's front-row targets when an attacker is selected in Battle Phase
    const isChoosingAttackTarget =
      !prompt &&
      state.phase === 'BATTLE' &&
      !state.battle &&
      state.activePlayer === viewing &&
      selection.selectedAttackerCircle !== null;

    const playableActs = new Set<CircleId>(selection.playableActCircles ?? []);

    for (const side of ['BOTTOM', 'TOP'] as const) {
      const pid = side === 'BOTTOM' ? viewing : opp;
      for (const c of ALL_CIRCLES) {
        const key = `${side}:${c}`;
        const glowGroup = this.circleRings.get(key);
        if (!glowGroup) continue;
        const unitId = state.players[pid].circles[c];

        const isSelectedAttacker = side === 'BOTTOM' && selection.selectedAttackerCircle === c;
        const isSelectedMove = side === 'BOTTOM' && selection.selectedMoveCircle === c;
        const isMoveDest = side === 'BOTTOM' && pairedMoveTarget === c;
        const isChooseCircle = side === 'BOTTOM' && c !== 'VC' && chooseCircles.includes(c);
        const isCallTarget = side === 'BOTTOM' && c !== 'VC' && isCallingFromHand;
        const isRideTarget = side === 'BOTTOM' && c === 'VC' && canRideSelectedOnVc;
        const isAttackTarget =
          side === 'TOP' &&
          isChoosingAttackTarget &&
          (c === 'VC' || c === 'FL' || c === 'FR') &&
          !!unitId;
        const isPlayableAct = side === 'BOTTOM' && playableActs.has(c);
        const isPromptTarget = !!unitId && validTargetIds.includes(unitId);

        const show =
          isPromptTarget ||
          isCallTarget ||
          isChooseCircle ||
          isRideTarget ||
          isMoveDest ||
          isAttackTarget ||
          isSelectedAttacker ||
          isSelectedMove ||
          isPlayableAct;
        // Always keep each rune and its glow in its true native color (crimson for VC, emerald green for RG)
        const runeTint = '#ffffff';
        const auraTint = c === 'VC' ? '#dc2626' : '#10b981';

        glowGroup.visible = show;
        const baseCircle = this.baseCirclePlanes.get(key);
        if (baseCircle) baseCircle.visible = !show;
        if (show) {
          // Always stay flush on the mat UNDER any card
          glowGroup.position.y = 0.016;
          for (const child of glowGroup.children) {
            const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
            m.color.set(child.userData.isAura ? auraTint : runeTint);
          }
          this.activeGlowRings.add(key);
        }
      }
    }
  }

  private clearLongPress(): void {
    if (this.longPressTimer !== null) {
      window.clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
  }

  private onPointerDown = (ev: PointerEvent): void => {
    this.clearLongPress();
    this.suppressNextClick = false;
    if (!this.latestState || !this.callbacks.onCardLongPress) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    this.longPressStartX = ev.clientX;
    this.longPressStartY = ev.clientY;

    const viewing =
      this.fixedPerspective ??
      (this.latestState.prompt ? this.latestState.prompt.playerId : this.latestState.activePlayer);

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const meshes = [...this.cardEntries.values()].filter((e) => e.mesh.visible).map((e) => e.mesh);
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (hits.length === 0) return;

    const hitId = hits[0].object.userData.instanceId as string;
    const hitCard = this.latestState.cards[hitId];
    if (!hitCard || hitCard.zone === 'DECK') return;
    if (
      hitCard.zone === 'HAND' &&
      hitCard.ownerId !== viewing &&
      !this.latestSelection.revealOpponentHand
    ) {
      return;
    }
    if (!hitCard.faceUp && hitCard.zone !== 'HAND') return;

    this.longPressTimer = window.setTimeout(() => {
      this.longPressTimer = null;
      this.suppressNextClick = true;
      this.callbacks.onCardLongPress?.(hitId);
    }, 380);
  };

  private onContextMenu = (ev: Event): void => {
    if (this.isPortraitViewport()) {
      ev.preventDefault();
    }
  };

  private onPointerUp = (): void => {
    this.clearLongPress();
  };

  private onPointerMove = (ev: PointerEvent): void => {
    if (this.longPressTimer !== null) {
      const dx = ev.clientX - this.longPressStartX;
      const dy = ev.clientY - this.longPressStartY;
      if (dx * dx + dy * dy > 100) {
        this.clearLongPress();
      }
    }
    // Touch pointers have no hover state — skip expensive raycasting on touch drag
    if (ev.pointerType === 'touch') return;
    const now = performance.now();
    if (now - this.lastHoverMoveTime < 24) return;
    this.lastHoverMoveTime = now;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

    if (!this.latestState) return;
    const viewing =
      this.fixedPerspective ??
      (this.latestState.prompt ? this.latestState.prompt.playerId : this.latestState.activePlayer);
    const handIds = new Set(this.latestState.players[viewing].hand);

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const meshes = this.scratchVisibleMeshes;
    meshes.length = 0;
    for (const e of this.cardEntries.values()) {
      if (e.mesh.visible) meshes.push(e.mesh);
    }
    const hits = this.raycaster.intersectObjects(meshes, false);
    const hitHand = hits.find((h) => handIds.has(h.object.userData.instanceId));
    const nextHovered = hitHand ? (hitHand.object.userData.instanceId as string) : null;

    // Inspect any face-up visible card (own hand, opponent hand when Peek is toggled on, or any face-up field/GC/damage card)
    const firstHitId = hits.length > 0 ? (hits[0].object.userData.instanceId as string) : null;
    const hitCard = firstHitId ? this.latestState.cards[firstHitId] : null;
    const canInspect =
      !!hitCard &&
      hitCard.zone !== 'DECK' &&
      (hitCard.zone === 'HAND' && hitCard.ownerId !== viewing
        ? !!this.latestSelection.revealOpponentHand
        : hitCard.faceUp);
    const nextInspected = canInspect ? firstHitId : null;

    // Show pointer cursor when hovering clickable hand cards, guardian cards, or valid field targets
    const prompt = this.latestSelection.suppressDamageFocus ? null : this.latestState.prompt;
    const validFieldTargetIds =
      prompt?.type === 'TRIGGER_POWER_TARGET' ||
      (prompt?.type === 'TRIGGER_EFFECT_TARGET' && prompt.triggerType !== 'HEAL')
        ? prompt.validTargetIds
        : prompt?.type === 'CHOOSE_CARD'
          ? prompt.validCardIds
          : [];
    const isClickableFieldUnit =
      !prompt &&
      !!hitCard &&
      (hitCard.zone === 'VC' ||
        (this.latestState.phase === 'MAIN' &&
          this.latestState.activePlayer === viewing &&
          hitCard.ownerId === viewing &&
          hitCard.zone === 'RC' &&
          (hitCard.circleId === 'FL' ||
            hitCard.circleId === 'BL' ||
            hitCard.circleId === 'FR' ||
            hitCard.circleId === 'BR' ||
            (!!hitCard.circleId &&
              (this.latestSelection.playableActCircles ?? []).includes(hitCard.circleId)))));
    const isDisabledHandCard =
      !!hitCard &&
      hitCard.zone === 'HAND' &&
      hitCard.ownerId === viewing &&
      firstHitId !== null &&
      !!this.latestSelection.disabledHandCardIds?.has(firstHitId);

    // Check if hovering any glowing/interactive circle pad (empty or occupied: Call, Ride, Swap, Forerunner, Attack, Trigger, ACT)
    const padHits = this.raycaster.intersectObjects([...this.circlePads.values()], false);
    const hoveredGlowPad = padHits.some((h) => {
      const { side, circleId } = h.object.userData as { side: 'BOTTOM' | 'TOP'; circleId: CircleId };
      return this.activeGlowRings.has(`${side}:${circleId}`);
    });

    // Also allow pointer cursor on standing front-row units during Battle Phase (to pick attacker)
    const isBattleAttacker =
      !prompt &&
      this.latestState.phase === 'BATTLE' &&
      !this.latestState.battle &&
      this.latestState.activePlayer === viewing &&
      !!hitCard &&
      hitCard.ownerId === viewing &&
      hitCard.orientation === 'STAND' &&
      (hitCard.circleId === 'VC' || hitCard.circleId === 'FL' || hitCard.circleId === 'FR');

    // Also allow pointer cursor on eligible Intercept units during Guard Step (including back-row / granted)
    const isInterceptCandidate =
      prompt?.type === 'GUARD_ACTION' &&
      prompt.playerId === viewing &&
      !!hitCard &&
      hitCard.ownerId === viewing &&
      !!hitCard.circleId &&
      hitCard.circleId !== 'VC' &&
      canUnitIntercept(this.latestState, this.latestRegistry, viewing, hitCard.circleId);

    const isClickableCard =
      !!hitCard &&
      (((hitCard.zone === 'HAND' && hitCard.ownerId === viewing) && !isDisabledHandCard) ||
        (hitCard.zone === 'GC' && hitCard.ownerId === viewing) ||
        hitCard.zone === 'DROP' ||
        (hitCard.zone === 'DAMAGE' &&
          hitCard.ownerId === viewing &&
          firstHitId !== null &&
          !!this.latestSelection.playableDamageActIds?.includes(firstHitId)) ||
        isClickableFieldUnit ||
        isBattleAttacker ||
        isInterceptCandidate ||
        (firstHitId !== null && validFieldTargetIds.includes(firstHitId)));

    this.renderer.domElement.style.cursor = isDisabledHandCard
      ? 'not-allowed'
      : isClickableCard || hoveredGlowPad
        ? 'pointer'
        : 'default';

    if (nextInspected !== this.inspectedCardId) {
      this.inspectedCardId = nextInspected;
      this.callbacks.onCardHover?.(nextInspected);
    }

    // Raise hand ONLY when hovering directly over a card in hand (never on empty bottom screen space)
    const nextHandZoneHovered = nextHovered !== null;

    if (nextHovered !== this.hoveredCardId || nextHandZoneHovered !== this.isHandZoneHovered) {
      this.hoveredCardId = nextHovered;
      this.isHandZoneHovered = nextHandZoneHovered;
      this.syncState(
        this.latestState,
        this.latestRegistry,
        this.latestSelection,
        this.fixedPerspective
      );
    }
  };

  private onPointerLeave = (): void => {
    if (this.hoveredCardId !== null || this.isHandZoneHovered) {
      this.hoveredCardId = null;
      this.isHandZoneHovered = false;
      if (this.latestState) {
        this.syncState(
          this.latestState,
          this.latestRegistry,
          this.latestSelection,
          this.fixedPerspective
        );
      }
    }
  };

  private onClick = (ev: MouseEvent): void => {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    if (!this.latestState) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const viewing =
      this.fixedPerspective ??
      (this.latestState.prompt ? this.latestState.prompt.playerId : this.latestState.activePlayer);
    const opp = opponentOf(viewing);

    // 1. Check cards first (hand cards & field units)
    const cardMeshes = [...this.cardEntries.values()].filter((e) => e.mesh.visible).map((e) => e.mesh);
    const cardHits = this.raycaster.intersectObjects(cardMeshes, false);
    if (cardHits.length > 0) {
      const id = cardHits[0].object.userData.instanceId as string;
      const inst = this.latestState.cards[id];
      if (inst) {
        if (inst.zone === 'HAND' && inst.ownerId === viewing) {
          this.callbacks.onHandCardClick(id);
          return;
        }
        if (inst.zone === 'GC' && inst.ownerId === viewing) {
          this.callbacks.onGuardCardClick?.(id);
          return;
        }
        if (inst.zone === 'DAMAGE' && inst.ownerId === viewing) {
          this.callbacks.onDamageCardClick?.(id);
          return;
        }
        if (inst.zone === 'DROP') {
          this.callbacks.onDropZoneClick?.(inst.ownerId);
          return;
        }
        if ((inst.zone === 'VC' || inst.zone === 'RC') && inst.circleId) {
          this.callbacks.onCircleClick(inst.ownerId, inst.circleId, inst.ownerId === opp);
          return;
        }
      }
    }

    // 2. Otherwise check empty circle pads
    const padMeshes = [...this.circlePads.values()];
    const padHits = this.raycaster.intersectObjects(padMeshes, false);
    if (padHits.length > 0) {
      const { side, circleId } = padHits[0].object.userData as {
        side: 'BOTTOM' | 'TOP';
        circleId: CircleId;
      };
      const pid = side === 'BOTTOM' ? viewing : opp;
      this.callbacks.onCircleClick(pid, circleId, side === 'TOP');
      return;
    }

    // 2b. Check drop zone pads (so clicking the Drop Zone works even near edges or when empty)
    const dropPadHits = this.raycaster.intersectObjects(this.dropPads, false);
    if (dropPadHits.length > 0) {
      const { side } = dropPadHits[0].object.userData as { side: 'BOTTOM' | 'TOP' };
      const pid = side === 'BOTTOM' ? viewing : opp;
      this.callbacks.onDropZoneClick?.(pid);
      return;
    }

    // 3. Clicked anywhere else on the board/background -> clear active selections
    this.callbacks.onEmptyClick?.();
  };

  private onFullscreenChange = (): void => {
    this.onResize();
    requestAnimationFrame(() => this.onResize());
    window.setTimeout(() => this.onResize(), 160);
  };

  private onResize(): void {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w <= 0 || h <= 0) return;
    this.applyCameraTransform();
    this.renderer.setSize(w, h);
    this.markSceneDirty(true);
    if (this.latestState) {
      this.syncState(
        this.latestState,
        this.latestRegistry,
        this.latestSelection,
        this.fixedPerspective
      );
    }
  }

  private isPortraitViewport(): boolean {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    return w / h < 0.85 || (w <= 900 && h > w);
  }

  public setCameraPan(mode: CameraPanMode): void {
    if (this.cameraPan === mode) return;
    this.cameraPan = mode;
    this.markSceneDirty(false);
  }

  public setPortraitSafeInsets(insets: PortraitSafeInsets | null, immediate = false): void {
    const prev = this.portraitSafeInsets;
    const unchanged =
      prev === null && insets === null
        ? true
        : prev !== null &&
          insets !== null &&
          Math.abs(prev.topPx - insets.topPx) < 0.5 &&
          Math.abs(prev.bottomPx - insets.bottomPx) < 0.5 &&
          Math.abs((prev.sideMarginPx ?? 6) - (insets.sideMarginPx ?? 6)) < 0.5;
    if (unchanged) return;
    this.portraitSafeInsets = insets ? { ...insets } : null;
    this.applyCameraTransform(immediate);
    this.markSceneDirty(false);
  }

  private applyCameraTransform(snapCamera = true): void {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    const aspect = w / h;
    this.camera.aspect = aspect;

    if (this.isPortraitViewport()) {
      // Adaptive portrait camera: fits all rear-guards of both players between top HUD & bottom hand
      const cam = this.portraitSafeInsets
        ? solvePortraitCameraForSafeRect(
            w,
            h,
            this.portraitSafeInsets.topPx,
            h - this.portraitSafeInsets.bottomPx,
            this.portraitSafeInsets.sideMarginPx ?? 6
          )
        : getDefaultPortraitCamera(aspect);

      this.baseCamFov = cam.fov;
      this.baseCamPos.set(0, cam.camY, cam.camZ);
      this.baseCamLook.set(0, 0, cam.lookZ);
      if (snapCamera && !this.focusDamageZone && this.cameraPan === 'CENTER') {
        this.camera.fov = this.baseCamFov;
        this.camera.position.copy(this.baseCamPos);
        this.currentCamLook.copy(this.baseCamLook);
        this.camera.lookAt(this.currentCamLook);
      }
      this.camera.updateProjectionMatrix();

      this.matGroup.position.set(PORTRAIT_MAT_POS.x, PORTRAIT_MAT_POS.y, PORTRAIT_MAT_POS.z);
      this.matGroup.rotation.set(PORTRAIT_MAT_ROT_X, 0, 0);
      this.updateGuardianCircleCssVar();
      return;
    }

    const t = this.viewTuning;
    this.baseCamFov = t.fov;
    this.camera.fov = t.fov;
    this.baseCamPos.set(0, t.camY, t.camZ);
    this.baseCamLook.set(0, 0, t.lookZ);
    if (!this.focusDamageZone && this.cameraPan === 'CENTER') {
      this.camera.position.copy(this.baseCamPos);
      this.currentCamLook.copy(this.baseCamLook);
      this.camera.lookAt(this.currentCamLook);
    }
    this.camera.updateProjectionMatrix();

    this.matGroup.position.set(0, t.matOffsetY, t.matOffsetZ);
    this.matGroup.rotation.set((t.matTiltX * Math.PI) / 180, 0, 0);
    this.updateGuardianCircleCssVar();
  }

  private updateGuardianCircleCssVar(): void {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w <= 0 || h <= 0) return;
    // Update camera & mat world matrices BEFORE projecting so fullscreen/resize transitions never use a stale matrix
    this.camera.updateMatrixWorld(true);
    this.matGroup.updateMatrixWorld(true);
    const v = new THREE.Vector3(0, 0, 0);
    this.matGroup.localToWorld(v);
    v.project(this.camera);
    const xPx = Math.round(((v.x + 1) / 2) * w);
    const yPx = Math.round(((1 - v.y) / 2) * h);
    document.documentElement.style.setProperty('--gc-center-x', `${xPx}px`);
    document.documentElement.style.setProperty('--gc-center-y', `${yPx}px`);
  }

  private animate = (): void => {
    if (
      this.hasAnnouncedReady &&
      (this.paused || (typeof document !== 'undefined' && document.hidden))
    ) {
      this.rafId = 0;
      return;
    }
    this.rafId = requestAnimationFrame(this.animate);
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;
    this.elapsedClock += dt;

    // Pick up any async texture/font repaints so cached layers refresh immediately
    const texRev = getTextureRevision();
    if (texRev !== this.lastTextureRevision) {
      this.lastTextureRevision = texRev;
      this.boardDirty = true;
      this.handOverlayDirty = true;
      this.hexOverlayDirty = true;
    }

    // Smooth camera pan to Damage Zone during Heal Trigger selection (and back when done)
    const camLerp = 1 - Math.exp(-dt * 8.5);
    let desiredCamPos = this.baseCamPos;
    let desiredCamLook = this.baseCamLook;
    if (this.focusDamageZone) {
      this.matGroup.updateMatrixWorld();
      const midZ = 0.72 + (Math.max(1, this.focusDamageCount) - 1) * 0.36;
      const dmgWorld = this.matGroup.localToWorld(this._tmpWorldVec.set(-3.85, 0.08, midZ));
      const isPort = this.isPortraitViewport();
      desiredCamLook = this._tmpDesiredCamLook.set(
        dmgWorld.x + (isPort ? 0.2 : 0.45),
        dmgWorld.y,
        dmgWorld.z
      );
      desiredCamPos = this._tmpDesiredCamPos.set(
        dmgWorld.x + (isPort ? 0.35 : 0.85),
        dmgWorld.y + (isPort ? 8.6 : 6.4),
        dmgWorld.z + (isPort ? 2.8 : 3.0)
      );
    } else if (this.cameraPan === 'LEFT') {
      // Pan camera to the left side (Damage Zone & Opponent Deck/Drop) without hand/HUD cards blocking
      this.matGroup.updateMatrixWorld();
      const isPort = this.isPortraitViewport();
      if (isPort) {
        // Preserve portrait safe-rect vertical framing (above 2D hand & below top HUD) while panning left
        const leftWorld = this.matGroup.localToWorld(this._tmpWorldVec.set(-3.85, 0.08, 0));
        const zShift = 0.35;
        desiredCamLook = this._tmpDesiredCamLook.set(
          leftWorld.x + 0.35,
          this.baseCamLook.y,
          this.baseCamLook.z + zShift
        );
        desiredCamPos = this._tmpDesiredCamPos.set(
          leftWorld.x + 0.45,
          this.baseCamPos.y * 1.12,
          this.baseCamPos.z + zShift
        );
      } else {
        const leftWorld = this.matGroup.localToWorld(this._tmpWorldVec.set(-3.85, 0.08, 0.9));
        desiredCamLook = this._tmpDesiredCamLook.set(
          leftWorld.x + 0.45,
          leftWorld.y,
          leftWorld.z
        );
        desiredCamPos = this._tmpDesiredCamPos.set(
          leftWorld.x + 0.65,
          leftWorld.y + 7.8,
          leftWorld.z + 4.4
        );
      }
    } else if (this.cameraPan === 'RIGHT') {
      // Pan camera to the right side (Deck & Drop Zone & Opponent Damage Zone) without hand/HUD cards blocking
      this.matGroup.updateMatrixWorld();
      const isPort = this.isPortraitViewport();
      if (isPort) {
        // Preserve portrait safe-rect vertical framing (above 2D hand & below top HUD) while panning right
        const rightWorld = this.matGroup.localToWorld(this._tmpWorldVec.set(3.85, 0.08, 0));
        const zShift = 0.45;
        desiredCamLook = this._tmpDesiredCamLook.set(
          rightWorld.x - 0.35,
          this.baseCamLook.y,
          this.baseCamLook.z + zShift
        );
        desiredCamPos = this._tmpDesiredCamPos.set(
          rightWorld.x - 0.45,
          this.baseCamPos.y * 1.12,
          this.baseCamPos.z + zShift
        );
      } else {
        const rightWorld = this.matGroup.localToWorld(this._tmpWorldVec.set(3.85, 0.08, 1.05));
        desiredCamLook = this._tmpDesiredCamLook.set(
          rightWorld.x - 0.45,
          rightWorld.y,
          rightWorld.z
        );
        desiredCamPos = this._tmpDesiredCamPos.set(
          rightWorld.x - 0.65,
          rightWorld.y + 7.8,
          rightWorld.z + 4.4
        );
      }
    }
    const desiredCamFov = this.baseCamFov;
    let camChanged = false;
    if (
      this.camera.position.distanceToSquared(desiredCamPos) > 0.0001 ||
      this.currentCamLook.distanceToSquared(desiredCamLook) > 0.0001
    ) {
      this.camera.position.lerp(desiredCamPos, camLerp);
      this.currentCamLook.lerp(desiredCamLook, camLerp);
      this.camera.lookAt(this.currentCamLook);
      camChanged = true;
    }
    if (Math.abs(this.camera.fov - desiredCamFov) > 0.01) {
      this.camera.fov += (desiredCamFov - this.camera.fov) * camLerp;
      this.camera.updateProjectionMatrix();
      camChanged = true;
    }
    if (camChanged) {
      this.updateGuardianCircleCssVar();
      this.boardDirty = true;
      this.handOverlayDirty = true;
      this.hexOverlayDirty = true;
      this.badgesDirty = true;
    }

    // Compute camera position in matGroup local space ONCE per frame (instead of per card)
    this.matGroup.updateMatrixWorld();
    const localCam = this.matGroup.worldToLocal(this._tmpLocalCam.copy(this.camera.position));
    const needGlobalBadgeRefresh = camChanged || this.badgesDirty;

    // Smooth cubic ease-in-out + parabolic arc + multi-stage waypoint queue for every card
    let anyBoardCardMoved = false;
    let anyHandCardMoved = false;
    for (const entry of this.cardEntries.values()) {
      let entryMoved = false;
      if (entry.standUpStartTimeMs !== undefined) {
        entryMoved = true;
        const elapsedMs = now - entry.standUpStartTimeMs;
        const flipDurMs = 500;
        const landAtMs = 2400;
        const flipStartMs = landAtMs - flipDurMs; // 1900ms -> lands at exact 2400ms mark
        if (elapsedMs < flipStartMs) {
          entry.mesh.position.copy(entry.startPos);
          entry.mesh.rotation.copy(entry.startRot);
          entry.mesh.scale.setScalar(entry.startScale);
          continue;
        }
        const t = Math.min(1, (elapsedMs - flipStartMs) / flipDurMs);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        entry.mesh.position.lerpVectors(entry.startPos, entry.targetPos, ease);
        if (entry.arcHeight > 0) {
          entry.mesh.position.y += Math.sin(t * Math.PI) * entry.arcHeight;
        }
        entry.mesh.rotation.x =
          entry.startRot.x + (entry.targetRot.x - entry.startRot.x) * ease;
        entry.mesh.rotation.y =
          entry.startRot.y + (entry.targetRot.y - entry.startRot.y) * ease;
        entry.mesh.rotation.z =
          entry.startRot.z + (entry.targetRot.z - entry.startRot.z) * ease;
        const sc = entry.startScale + (entry.targetScale - entry.startScale) * ease;
        entry.mesh.scale.set(sc, sc, sc);

        if (t >= 1) {
          entry.standUpStartTimeMs = undefined;
          entry.hideBadgesUntilLand = false;
          entry.animElapsed = entry.animDuration;
          entry.mesh.position.copy(entry.targetPos);
          entry.mesh.rotation.copy(entry.targetRot);
          entry.mesh.scale.setScalar(entry.targetScale);
          entry.powerSprite.visible = entry.showBadges;
          entry.gradeSprite.visible = entry.showBadges;
          if (entry.playLandSound) {
            entry.playLandSound = false;
            const isVg = !!entry.playLandIsVanguard;
            entry.playLandIsVanguard = false;
            this.callbacks.onCardLand?.(isVg);
          }
        }
      } else {
        if (entry.startDelay > 0) {
          entry.startDelay = Math.max(0, entry.startDelay - dt);
          if (entry.startDelay <= 0 && entry.isTriggerReveal) {
            setObjectLayer(entry.mesh, LAYER_TRIGGER_OVERLAY);
            this.boardDirty = true;
          }
          continue;
        }
        if (entry.isTriggerReveal && !entry.mesh.layers.isEnabled(LAYER_TRIGGER_OVERLAY)) {
          setObjectLayer(entry.mesh, LAYER_TRIGGER_OVERLAY);
          this.boardDirty = true;
        }
        if (entry.playMoveSoundOnStart) {
          entry.playMoveSoundOnStart = false;
          this.callbacks.onCardMove?.();
        }
        if (entry.animElapsed < entry.animDuration) {
          entryMoved = true;
          entry.animElapsed = Math.min(entry.animDuration, entry.animElapsed + dt);
          const t = entry.animElapsed / entry.animDuration;
          const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

          entry.mesh.position.lerpVectors(entry.startPos, entry.targetPos, ease);
          if (entry.arcHeight > 0) {
            entry.mesh.position.y += Math.sin(t * Math.PI) * entry.arcHeight;
          }
          entry.mesh.rotation.x =
            entry.startRot.x + (entry.targetRot.x - entry.startRot.x) * ease;
          entry.mesh.rotation.y =
            entry.startRot.y + (entry.targetRot.y - entry.startRot.y) * ease;
          entry.mesh.rotation.z =
            entry.startRot.z + (entry.targetRot.z - entry.startRot.z) * ease;

          const sc = entry.startScale + (entry.targetScale - entry.startScale) * ease;
          entry.mesh.scale.set(sc, sc, sc);

          // Advance to next waypoint when current stage completes, or trigger landing sound when card touches down on mat
          if (entry.animElapsed >= entry.animDuration) {
            if (entry.queue.length > 0) {
              const next = entry.queue.shift()!;
              if (next.playMoveSound) {
                this.callbacks.onCardMove?.();
              }
              entry.startPos.copy(entry.mesh.position);
              entry.startRot.copy(entry.mesh.rotation);
              entry.startScale = entry.mesh.scale.x;
              entry.targetPos.copy(next.pos);
              entry.targetRot.copy(next.rot);
              entry.targetScale = next.scale;
              entry.animElapsed = 0;
              entry.animDuration = next.duration;
              entry.arcHeight = next.arcHeight;
            } else {
              if (entry.playLandSound) {
                entry.playLandSound = false;
                const isVg = !!entry.playLandIsVanguard;
                entry.playLandIsVanguard = false;
                this.callbacks.onCardLand?.(isVg);
              }
              if (entry.isTriggerReveal) {
                entry.isTriggerReveal = false;
                const destLayer =
                  entry.lastZone === 'HAND' ? LAYER_HAND_OVERLAY : LAYER_BOARD;
                setObjectLayer(entry.mesh, destLayer);
                if (destLayer === LAYER_HAND_OVERLAY) {
                  anyHandCardMoved = true;
                } else {
                  anyBoardCardMoved = true;
                }
              }
              if (entry.hideAfterAnim) {
                entry.hideAfterAnim = false;
                entry.mesh.visible = false;
                anyBoardCardMoved = true;
                anyHandCardMoved = true;
                const arrivedId = entry.mesh.userData.instanceId as string | undefined;
                if (arrivedId) {
                  this.callbacks.onDriveCardArrived?.(arrivedId);
                }
              }
            }
          }
        }
      }

      if (entryMoved) {
        if (entry.mesh.layers.isEnabled(LAYER_HAND_OVERLAY)) {
          anyHandCardMoved = true;
        } else {
          anyBoardCardMoved = true;
        }
      }

      // Position upright camera-facing Grade & Power sprites anchored directly to the card's frame
      // Pulling along the camera ray gives ZERO perspective parallax at every board position (near & far)!
      if (
        entry.showBadges &&
        !entry.hideBadgesUntilLand &&
        (entryMoved || needGlobalBadgeRefresh)
      ) {
        const p = entry.mesh.position;
        const s = entry.mesh.scale.x;
        const pwrAnchor = this._tmpPwrAnchor;
        const grdAnchor = this._tmpGrdAnchor;

        if (entry.isRested) {
          // Rotated card footprint: CARD_HEIGHT wide (X) x CARD_WIDTH tall (Z)
          // Power plate centered along the bottom edge; Grade hex on the left.
          // When Critical badge is active, lift Grade hex above the Critical box so the two
          // stack cleanly on the left and stay vertically centered with the Power box.
          const leftEdgeX = (entry.isTopOwner ? 0.4 : 0.38) * CARD_HEIGHT * s;
          pwrAnchor.set(p.x, p.y + 0.02, p.z + CARD_WIDTH * 0.4 * s);
          const grdZ = entry.hasCritBadge
            ? p.z + CARD_WIDTH * 0.25 * s
            : p.z + CARD_WIDTH * 0.37 * s;
          grdAnchor.set(p.x - leftEdgeX, p.y + 0.02, grdZ);
        } else {
          // Standing card footprint: CARD_WIDTH wide (X) x CARD_HEIGHT tall (Z)
          // Account for slight vertical asymmetry of the drawn concave frame (y=48..672 on 746px canvas)
          const topEdgeZ = (entry.isTopOwner ? 0.36 : 0.39) * CARD_HEIGHT * s;
          const botEdgeZ = (entry.isTopOwner ? 0.41 : 0.38) * CARD_HEIGHT * s;
          pwrAnchor.set(p.x, p.y + 0.02, p.z + botEdgeZ);
          grdAnchor.set(p.x - CARD_WIDTH * 0.4 * s, p.y + 0.02, p.z - topEdgeZ);
        }

        const pwrRay = this._tmpRay.copy(localCam).sub(pwrAnchor).normalize();
        entry.powerSprite.position.copy(pwrAnchor).addScaledVector(pwrRay, 0.22);

        const grdRay = this._tmpRay.copy(localCam).sub(grdAnchor).normalize();
        entry.gradeSprite.position.copy(grdAnchor).addScaledVector(grdRay, 0.28);

        // Scale Grade & Power badges directly to the card's 3D scale so every unit on the field
        // has the exact same crisp badge-to-card proportion on both desktop and portrait mobile.
        // When the Critical stretched-hex badge is nested at the bottom-left of the Power plate,
        // shift left & forward so the main Power plate stays dead-center on the card while
        // Grade (top-left) + Critical (bottom-left) stay vertically centered with the Power box.
        const pwrW = CARD_WIDTH * 0.94 * s;
        const baseH = pwrW * (116 / 396);
        const texImg = entry.powerSprite.material.map?.image as HTMLCanvasElement | undefined;
        const widthRatio = texImg && texImg.width > 0 ? texImg.width / 396 : 1;
        const heightRatio = texImg && texImg.height > 0 ? texImg.height / 116 : 1;
        if (widthRatio > 1.01) {
          entry.powerSprite.position.x -= ((widthRatio - 1) * pwrW) / 2;
        }
        if (heightRatio > 1.01) {
          entry.powerSprite.position.z += ((heightRatio - 1) * baseH) / 2;
        }
        entry.powerSprite.scale.set(pwrW * widthRatio, baseH * heightRatio, 1);

        const grdW = CARD_WIDTH * 0.34 * s;
        entry.gradeSprite.scale.set(grdW, grdW * (160 / 168), 1);
      }
    }
    this.badgesDirty = false;

    if (anyBoardCardMoved) {
      this.boardDirty = true;
      this.shadowMapDirty = true;
    }
    if (anyHandCardMoved) {
      this.handOverlayDirty = true;
    }

    // Animate floating 3D character holograms (smooth materialize, gentle hover bob, spinning base ring)
    for (const [id, holo] of this.holoEntries.entries()) {
      const cardEntry = this.cardEntries.get(id);
      if (cardEntry?.hideBadgesUntilLand) {
        holo.group.visible = false;
        holo.currentScale = 0.01;
        continue;
      }
      if (holo.active && !holo.group.visible) {
        holo.group.visible = true;
      }
      holo.currentScale += (holo.targetScale - holo.currentScale) * Math.min(1, dt * 8);
      if (!holo.active && holo.currentScale < 0.02) {
        holo.group.visible = false;
        continue;
      }
      this.boardDirty = true;
      holo.group.scale.set(holo.currentScale, holo.currentScale, holo.currentScale);
      holo.standee.position.y =
        holo.baseY + Math.sin(this.elapsedClock * 2.2 + holo.phase) * 0.025;
      holo.ring.rotation.z += dt * 0.7;

      const sMat = holo.standee.material as THREE.MeshBasicMaterial;
      sMat.opacity += (holo.targetOpacity - sMat.opacity) * Math.min(1, dt * 8);
      const rMat = holo.ring.material as THREE.MeshBasicMaterial;
      rMat.opacity = sMat.opacity * 0.72;
      const bMat = holo.beam.material as THREE.MeshBasicMaterial;
      bMat.opacity = sMat.opacity * 0.16;
    }

    // Smoothly fade-in/out the golden card border glow on field units with activatable ACT skills
    const actGlowWave = 0.5 - 0.5 * Math.cos(this.elapsedClock * 3.4);
    const actGlowOpacity = 0.12 + actGlowWave * 0.88;
    for (const entry of this.cardEntries.values()) {
      if (entry.pulseSelectionGlow && entry.selectionGlow.visible) {
        (entry.selectionGlow.material as THREE.MeshBasicMaterial).opacity = actGlowOpacity;
        if (entry.mesh.layers.isEnabled(LAYER_HAND_OVERLAY)) {
          this.handOverlayDirty = true;
        } else {
          this.boardDirty = true;
        }
      }
    }

    // Expanded & brightened pulsing radial aura on active mat-circle highlights
    if (this.activeGlowRings.size > 0) {
      this.boardDirty = true;
      const wave = 0.5 - 0.5 * Math.cos(this.elapsedClock * 4.2);
      const runeOpacity = 0.38 + wave * 0.62;
      const auraOpacity = 0.26 + wave * 0.34;
      for (const key of this.activeGlowRings) {
        const glowGroup = this.circleRings.get(key);
        if (!glowGroup) continue;
        glowGroup.scale.set(1, 1, 1);
        for (const child of glowGroup.children) {
          const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
          m.opacity = child.userData.isAura ? auraOpacity : runeOpacity;
        }
      }
    }

    // Animate 0.8s brisk 6-chevron anime arrow stream(s) & auto-disappear
    if (this.attackArrowGroup && this.attackArrowStreams.length > 0) {
      this.boardDirty = true;
      this.attackArrowAge += dt;
      if (this.attackArrowAge >= this.attackArrowDuration) {
        this.clearAttackArrow();
      } else {
        const flightDuration = 0.35;
        const stagger = 0.088;

        for (const stream of this.attackArrowStreams) {
          for (let i = 0; i < stream.pulses.length; i++) {
            const arrow = stream.pulses[i];
            const localAge = this.attackArrowAge - i * stagger;
            if (localAge < 0 || localAge > flightDuration) {
              arrow.visible = false;
              continue;
            }

            const t = localAge / flightDuration;
            const easeT = 0.25 * t + 0.75 * (1 - Math.pow(1 - t, 1.8));
            const u = 0.1 + easeT * 0.85;

            const alphaIn = Math.min(1, t / 0.14);
            const alphaOut = t > 0.74 ? Math.pow(1 - (t - 0.74) / 0.26, 1.4) : 1;
            const alpha = alphaIn * alphaOut;

            if (alpha <= 0.005) {
              arrow.visible = false;
              continue;
            }

            arrow.visible = true;
            arrow.position.copy(stream.curve.getPoint(u));
            this.orientAlongCurve(arrow, stream.curve.getTangent(u));

            const sc = 0.82 + 0.24 * Math.sin(Math.min(1, t * 1.1) * Math.PI * 0.72);
            arrow.scale.set(sc, sc, sc);

            for (const child of arrow.children) {
              if (child instanceof THREE.Mesh) {
                const baseOp = (child.userData.baseOpacity as number) ?? 0.95;
                (child.material as THREE.MeshBasicMaterial).opacity = baseOp * alpha;
              }
            }
          }
        }
      }
    }

    // Animate Vanguard Dear Days–style battle clash power hexagons
    const hexBaseScale = this.isPortraitViewport() ? 1.12 : 1.22;
    const stepBattleHex = (hex: BattleClashHex | null): BattleClashHex | null => {
      if (!hex) return null;
      if (hex.closing) {
        this.hexOverlayDirty = true;
        hex.closeAge += dt;
        const ct = Math.min(1, hex.closeAge / 0.18);
        if (ct >= 1) {
          this.disposeBattleClashHex(hex);
          return null;
        }
        const s = hexBaseScale * (1 - ct * 0.35);
        hex.sprite.scale.set(s, s, 1);
        hex.sprite.material.opacity = Math.pow(1 - ct, 1.4);
        return hex;
      }

      const wasAnimating =
        hex.appearAge < 1 || hex.pulseAge < 1 || hex.rollElapsed < hex.rollDuration;

      // Crisp pop-in overshoot (0 -> 1.12 -> 1.0 over 0.18s)
      hex.appearAge = Math.min(1, hex.appearAge + dt / 0.18);
      const ap = hex.appearAge;
      const popScale =
        ap < 0.65
          ? 0.3 + (ap / 0.65) * 0.82
          : 1.12 - ((ap - 0.65) / 0.35) * 0.12;

      // Subtle scale bump when power changes mid-battle (e.g. Guard / Trigger)
      let updateBump = 1;
      if (hex.pulseAge < 1) {
        hex.pulseAge = Math.min(1, hex.pulseAge + dt / 0.22);
        updateBump = 1 + 0.12 * Math.sin(hex.pulseAge * Math.PI);
      }

      const finalScale = hexBaseScale * popScale * updateBump;
      hex.sprite.scale.set(finalScale, finalScale, 1);
      hex.sprite.material.opacity = Math.min(1, ap * 2.5);

      // Smoothly roll the displayed power number up/down to targetPower
      if (hex.rollElapsed < hex.rollDuration) {
        hex.rollElapsed = Math.min(hex.rollDuration, hex.rollElapsed + dt);
        const rt = hex.rollElapsed / hex.rollDuration;
        const easeOut = 1 - Math.pow(1 - rt, 2.2);
        hex.currentPower = hex.startPower + (hex.targetPower - hex.startPower) * easeOut;
      } else {
        hex.currentPower = hex.targetPower;
      }

      const roundedPower = Math.round(hex.currentPower);
      if (
        roundedPower !== hex.lastPaintedPower ||
        hex.isNullified !== hex.lastPaintedNullified
      ) {
        drawBattleClashHex(hex.canvas, roundedPower, hex.role, hex.isNullified);
        hex.texture.needsUpdate = true;
        hex.lastPaintedPower = roundedPower;
        hex.lastPaintedNullified = hex.isNullified;
        this.hexOverlayDirty = true;
      } else if (wasAnimating) {
        this.hexOverlayDirty = true;
      }
      return hex;
    };
    this.battleAtkHex = stepBattleHex(this.battleAtkHex);
    this.battleDefHexes = this.battleDefHexes
      .map((hex) => stepBattleHex(hex))
      .filter((hex): hex is BattleClashHex => hex !== null);

    // Animate expanding 3D pulse rings & card-placement circle bursts (delayed until card lands on mat!)
    for (let i = this.pulseRings.length - 1; i >= 0; i--) {
      const r = this.pulseRings[i];
      if (r.triggerAtMs !== undefined) {
        if (now < r.triggerAtMs) {
          continue;
        }
        r.triggerAtMs = undefined;
        r.mesh.visible = true;
      }
      if (r.delay && r.delay > 0) {
        r.delay -= dt;
        if (r.delay <= 0) {
          r.mesh.visible = true;
          if (r.mesh.userData.isTriggerBurst && r.mesh.userData.triggerType) {
            this.callbacks.onTriggerBurst?.(
              String(r.mesh.userData.triggerType),
              String(r.mesh.userData.cardInstanceId ?? '')
            );
          }
        }
        continue;
      }
      if (r.mesh.userData.isPowerGain) {
        this.hexOverlayDirty = true;
      } else if (!r.mesh.userData.isTriggerBurst) {
        this.boardDirty = true;
      }
      r.age += dt;
      const t = Math.min(1, r.age / r.maxAge);
      if (r.mesh.userData.isPowerGain) {
        const easeOut = 1 - Math.pow(1 - t, 2);
        const startX = (r.mesh.userData.startX as number) ?? r.mesh.position.x;
        const startY = (r.mesh.userData.startY as number) ?? r.mesh.position.y;
        const startZ = (r.mesh.userData.startZ as number) ?? r.mesh.position.z;
        const riseX = (r.mesh.userData.riseX as number) ?? 0;
        const riseY = (r.mesh.userData.riseY as number) ?? 0.62;
        const riseZ = (r.mesh.userData.riseZ as number) ?? -0.34;
        r.mesh.position.x = startX + riseX * easeOut;
        r.mesh.position.y = startY + riseY * easeOut;
        r.mesh.position.z = startZ + riseZ * easeOut;
        if (r.mesh instanceof THREE.Sprite) {
          (r.mesh.material as THREE.SpriteMaterial).opacity = Math.max(0, 1 - t * t);
        }
      } else if (r.mesh.userData.isTriggerBurst) {
        // Steady, non-bouncing Trigger Icon with crisp fade-in, clear hold, and smooth fade-out
        const popIn = t < 0.1;
        const hold = t >= 0.1 && t < 0.72;
        const fadeOutP = Math.max(0, (t - 0.72) / 0.28);
        const iconAlpha = popIn ? t / 0.1 : hold ? 1 : Math.pow(1 - fadeOutP, 1.4);
        const flareAlpha = popIn
          ? t / 0.1
          : hold
            ? 1 - ((t - 0.1) / 0.62) * 0.25
            : Math.pow(1 - fadeOutP, 1.35) * 0.75;

        r.mesh.scale.set(1, 1, 1);
        r.mesh.traverse((obj) => {
          if (obj instanceof THREE.Sprite) {
            const m = obj.material as THREE.SpriteMaterial;
            if (obj.userData.isFlare) {
              m.opacity = flareAlpha * (obj.userData.baseOp ?? 0.9) * 0.58;
              if (obj.userData.spin) {
                m.rotation += dt * 0.28;
              }
            } else if (obj.userData.isAura) {
              m.opacity = flareAlpha * (obj.userData.baseOp ?? 0.9) * 0.55;
            } else {
              m.opacity = iconAlpha;
            }
          } else if (obj instanceof THREE.Mesh && obj.userData.isShard) {
            const m = obj.material as THREE.MeshBasicMaterial;
            const d = t * 1.15;
            obj.position.set(
              (obj.userData.vx as number) * d,
              (obj.userData.vy as number) * d,
              (obj.userData.vz as number) * d
            );
            obj.rotation.x += dt * 5;
            m.opacity = Math.pow(1 - t, 1.2);
          }
        });
      } else if (r.mesh.userData.isLimitBreakRune) {
        const easeOut = 1 - Math.pow(1 - t, 3);
        const fadeIn = Math.sin(Math.min(1, t / 0.12) * Math.PI * 0.5);
        const fadeOut = t < 0.45 ? 1 : Math.pow(1 - (t - 0.45) / 0.55, 1.35);
        const alpha = fadeIn * fadeOut;
        const scale = 0.65 + easeOut * 1.15;
        r.mesh.scale.set(scale, 1, scale);
        r.mesh.rotation.y += dt * 3.4;
        r.mesh.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const m = obj.material as THREE.MeshBasicMaterial;
            m.opacity = obj.userData.isAura ? alpha * 0.9 : alpha;
          }
        });
      } else if (r.mesh.userData.isCircleBurst) {
        const easeOut = 1 - Math.pow(1 - t, 3);
        const scale = 1 + easeOut * 1.45;
        r.mesh.scale.set(scale, 1, scale);
        const fade = Math.pow(1 - t, 1.3);
        r.mesh.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const m = obj.material as THREE.MeshBasicMaterial;
            m.opacity = obj.userData.isAura ? fade * 0.85 : fade;
          }
        });
      } else if (r.mesh.userData.isPulseShockwave) {
        const easeOut = 1 - Math.pow(1 - t, 3);
        const fadeIn = Math.sin(Math.min(1, t / 0.07) * Math.PI * 0.5);
        r.mesh.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const m = obj.material as THREE.MeshBasicMaterial;
          const role = obj.userData.role as string | undefined;
          if (role === 'flash') {
            const s = 0.18 + easeOut * 1.75;
            obj.scale.set(s, s, 1);
            m.opacity = Math.pow(1 - t, 2.8) * 0.38;
          } else if (role === 'primaryRing') {
            const s = 0.14 + easeOut * 3.1;
            obj.scale.set(s, s, 1);
            m.opacity = fadeIn * Math.pow(1 - t, 1.85) * 0.8;
          } else if (role === 'coreRing') {
            const s = 0.13 + easeOut * 3.05;
            obj.scale.set(s, s, 1);
            m.opacity = fadeIn * Math.pow(Math.max(0, 1 - t * 1.75), 1.7) * 0.48;
          } else if (role === 'trailRing') {
            if (t < 0.12) {
              m.opacity = 0;
            } else {
              const t2 = (t - 0.12) / 0.88;
              const easeOut2 = 1 - Math.pow(1 - t2, 3);
              const fadeIn2 = Math.sin(Math.min(1, t2 / 0.12) * Math.PI * 0.5);
              const s = 0.12 + easeOut2 * 2.85;
              obj.scale.set(s, s, 1);
              m.opacity = fadeIn2 * Math.pow(1 - t2, 1.9) * 0.45;
            }
          } else if (role === 'arcRing') {
            const s = 0.14 + easeOut * 2.85;
            obj.scale.set(s, s, 1);
            obj.rotation.z += dt * 2.1;
            m.opacity = fadeIn * Math.pow(1 - t, 1.85) * 0.78;
          } else if (role === 'innerArcRing') {
            const s = 0.12 + easeOut * 2.4;
            obj.scale.set(s, s, 1);
            obj.rotation.z -= dt * 2.6;
            m.opacity = fadeIn * Math.pow(1 - t, 1.95) * 0.58;
          } else if (role === 'spark') {
            const angle = obj.userData.angle as number;
            const startR = obj.userData.startR as number;
            const travel = obj.userData.travel as number;
            const dist = startR + easeOut * travel;
            obj.position.x = Math.cos(angle) * dist;
            obj.position.z = Math.sin(angle) * dist;
            const stretch = Math.max(0.28, 1 - t * 0.7);
            obj.scale.set(1, stretch, 1);
            m.opacity = Math.pow(Math.max(0, 1 - t * 1.3), 1.6) * 0.75;
          }
        });
      } else {
        const scale = 1 + t * 3.4;
        r.mesh.scale.set(scale, scale, 1);
        ((r.mesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.9;
      }
      if (t >= 1) {
        r.mesh.parent?.remove(r.mesh);
        r.mesh.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            (obj.material as THREE.Material).dispose();
          } else if (obj instanceof THREE.Sprite) {
            (obj.material as THREE.SpriteMaterial).dispose();
          }
        });
        this.pulseRings.splice(i, 1);
      }
    }

    let didShake = false;
    const savedCamPos = this._tmpSavedCamPos.copy(this.camera.position);
    if (this.shakeRemaining > 0) {
      this.shakeRemaining = Math.max(0, this.shakeRemaining - dt);
      const progress = 1 - this.shakeRemaining / Math.max(0.001, this.shakeDuration);
      const decay = Math.pow(1 - progress, 1.7);
      const freq = 46;
      const ox =
        Math.sin((progress * freq + this.shakeSeed) * Math.PI) * this.shakeIntensity * decay;
      const oy =
        Math.cos((progress * freq * 1.37 + this.shakeSeed * 1.7) * Math.PI) *
        this.shakeIntensity *
        0.8 *
        decay;
      this.camera.position.x += ox;
      this.camera.position.y += oy;
      didShake = true;
      this.boardDirty = true;
      this.handOverlayDirty = true;
      this.hexOverlayDirty = true;
    }

    const srcCanvas = this.renderer.domElement;
    let renderedAnyOverlay = false;
    const renderOverlay = (
      layer: number,
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D | null,
      active: boolean,
      hadContent: boolean,
      dirty = true
    ): boolean => {
      if (!ctx) return false;
      if (!active) {
        if (hadContent) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        return false;
      }
      const sizeMismatch =
        canvas.width !== srcCanvas.width || canvas.height !== srcCanvas.height;
      if (!dirty && hadContent && !sizeMismatch) {
        return true;
      }
      if (sizeMismatch) {
        canvas.width = srcCanvas.width;
        canvas.height = srcCanvas.height;
      }
      if (!renderedAnyOverlay) {
        this.scene.background = null;
      }
      renderedAnyOverlay = true;
      this.camera.layers.set(layer);
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.render(this.scene, this.camera);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(srcCanvas, 0, 0);
      return true;
    };

    const hasHexOverlay =
      !!this.battleAtkHex ||
      this.battleDefHexes.length > 0 ||
      this.pulseRings.some((r) => r.mesh.visible && !!r.mesh.userData.isPowerGain);

    let hasHandOverlay = false;
    let hasTriggerOverlay = this.pulseRings.some(
      (r) => r.mesh.visible && !!r.mesh.userData.isTriggerBurst
    );
    for (const entry of this.cardEntries.values()) {
      if (!entry.mesh.visible) continue;
      if (entry.isTriggerReveal && entry.startDelay <= 0) {
        hasTriggerOverlay = true;
      } else if (entry.mesh.layers.isEnabled(LAYER_HAND_OVERLAY)) {
        hasHandOverlay = true;
      }
    }

    this.hexOverlayHasContent = renderOverlay(
      LAYER_HEX_OVERLAY,
      this.hexOverlayCanvas,
      this.hexOverlayCtx,
      hasHexOverlay,
      this.hexOverlayHasContent,
      this.hexOverlayDirty
    );
    this.hexOverlayDirty = false;
    this.handOverlayHasContent = renderOverlay(
      LAYER_HAND_OVERLAY,
      this.handOverlayCanvas,
      this.handOverlayCtx,
      hasHandOverlay,
      this.handOverlayHasContent,
      this.handOverlayDirty
    );
    this.handOverlayDirty = false;
    this.triggerOverlayHasContent = renderOverlay(
      LAYER_TRIGGER_OVERLAY,
      this.triggerOverlayCanvas,
      this.triggerOverlayCtx,
      hasTriggerOverlay,
      this.triggerOverlayHasContent,
      true
    );

    // Only render the main 3D board when something on the board changed or an overlay overwrote srcCanvas.
    // Shadow map is updated ONLY for the board layer and ONLY when board cards moved/synced.
    if (this.boardDirty || renderedAnyOverlay || !this.hasAnnouncedReady) {
      if (this.shadowMapDirty) {
        this.renderer.shadowMap.needsUpdate = true;
        this.shadowMapDirty = false;
      }
      this.scene.background = this.sceneBgColor;
      this.renderer.setClearColor(this.sceneBgColor, 1);
      this.camera.layers.set(LAYER_BOARD);
      this.renderer.render(this.scene, this.camera);
      this.boardDirty = false;
    }

    if (didShake) {
      this.camera.position.copy(savedCamPos);
      if (this.shakeRemaining <= 0) {
        this.shakeIntensity = 0;
      }
    }
    if (!this.hasAnnouncedReady) {
      this.hasAnnouncedReady = true;
      this.callbacks.onReady?.();
      if (this.paused || (typeof document !== 'undefined' && document.hidden)) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }
  };

  public getViewTuning(): ViewTuning {
    return { ...this.viewTuning };
  }

  public setViewTuning(partial: Partial<ViewTuning>): void {
    this.viewTuning = { ...this.viewTuning, ...partial };
    this.applyCameraTransform();
    this.markSceneDirty(true);

    if (this.latestState) {
      this.syncState(
        this.latestState,
        this.latestRegistry,
        this.latestSelection,
        this.fixedPerspective
      );
    }
  }

  public getGuardianCircleScreenPosition(): { x: number; y: number } | null {
    const v = new THREE.Vector3(0, 0.05, 0);
    this.matGroup.updateMatrixWorld(true);
    this.matGroup.localToWorld(v);
    v.project(this.camera);
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    if (w <= 0 || h <= 0) return null;
    return {
      x: ((v.x + 1) / 2) * w,
      y: ((1 - v.y) / 2) * h,
    };
  }

  public getCircleScreenPosition(
    circleId: CircleId,
    isTop: boolean
  ): { x: number; y: number } | null {
    const pos = getCirclePosition(circleId, isTop);
    const v = new THREE.Vector3(pos.x, 0.55, pos.z);
    this.matGroup.updateMatrixWorld(true);
    this.matGroup.localToWorld(v);
    v.project(this.camera);
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    if (w <= 0 || h <= 0) return null;
    return {
      x: ((v.x + 1) / 2) * w,
      y: ((1 - v.y) / 2) * h,
    };
  }

  public getCircleScreenRect(
    circleId: CircleId,
    isTop: boolean
  ): {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
    cx: number;
    cy: number;
  } | null {
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    if (w <= 0 || h <= 0) return null;

    const pos = getCirclePosition(circleId, isTop);
    const halfW = CARD_WIDTH / 2;
    const halfH = CARD_HEIGHT / 2;
    const y = pos.y + 0.05;
    this.matGroup.updateMatrixWorld(true);

    const corners = [
      new THREE.Vector3(pos.x - halfW, y, pos.z - halfH),
      new THREE.Vector3(pos.x + halfW, y, pos.z - halfH),
      new THREE.Vector3(pos.x - halfW, y, pos.z + halfH),
      new THREE.Vector3(pos.x + halfW, y, pos.z + halfH),
    ];

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const c of corners) {
      this.matGroup.localToWorld(c);
      c.project(this.camera);
      const sx = ((c.x + 1) / 2) * w;
      const sy = ((1 - c.y) / 2) * h;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }

    return {
      left: minX,
      top: minY,
      right: maxX,
      bottom: maxY,
      width: Math.max(1, maxX - minX),
      height: Math.max(1, maxY - minY),
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
    };
  }

  public dispose(): void {
    this.clearAttackArrow();
    this.clearBattleClashHexes();
    this.clearLongPress();
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    document.removeEventListener('fullscreenchange', this.onFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', this.onFullscreenChange);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.onPointerUp);
    this.renderer.domElement.removeEventListener('pointercancel', this.onPointerUp);
    this.renderer.domElement.removeEventListener('pointermove', this.onPointerMove);
    this.renderer.domElement.removeEventListener('pointerleave', this.onPointerLeave);
    this.renderer.domElement.removeEventListener('click', this.onClick);
    this.renderer.domElement.removeEventListener('contextmenu', this.onContextMenu);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onWebGLContextLost);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.onWebGLContextRestored);

    // Dispose scene geometries, materials, and local textures to free GPU VRAM
    for (const tex of this.triggerIconTextures.values()) {
      tex.dispose();
    }
    this.triggerIconTextures.clear();
    this.vcRingTex?.dispose();
    this.rgRingTex?.dispose();
    this.bloomTex?.dispose();
    this.shockwaveRingTex?.dispose();
    this.energyArcTex?.dispose();
    this.cardGlowTex?.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m?.dispose();
      } else if (obj instanceof THREE.Sprite) {
        obj.material?.dispose();
      }
    });
    this.cardEntries.clear();
    this.holoEntries.clear();
    this.circlePads.clear();
    this.baseCirclePlanes.clear();
    this.circleRings.clear();

    this.renderer.dispose();
    // Explicitly release the WebGL context slot so repeated New Game / Main Menu transitions
    // never exhaust the mobile browser WebGL context limit.
    this.renderer.forceContextLoss();
    for (const el of [
      this.renderer.domElement,
      this.hexOverlayCanvas,
      this.handOverlayCanvas,
      this.triggerOverlayCanvas,
    ]) {
      el.width = 0;
      el.height = 0;
      if (el.parentElement === this.container) {
        this.container.removeChild(el);
      }
    }
  }
}
