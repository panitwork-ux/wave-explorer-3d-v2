
import * as THREE from 'three';
import { WAVE_COMPONENTS, GameState, PlayerData } from './definitions';
import { buildWorld, createMCPlayer } from './entities';
import {
  showScreen, updateHUD, showInteractionPrompt,
  updateCollectedList, showQuiz, showInfoPanel, initInfoClose, updateHotbar
} from './ui';
import { clamp, distance2D, lerp } from './utils';

interface JoystickState {
  active: boolean;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  touchId: number | null;
}

interface CameraState {
  yaw: number;
  pitch: number;
  touchStartX: number;
  touchStartY: number;
  touchId: number | null;
}

export class Game {
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private clock: THREE.Clock = new THREE.Clock();

  private player!: THREE.Group;
  private markers: Map<string, THREE.Group> = new Map();
  private waveDisplay!: { group: THREE.Group; update: (t: number) => void };
  private cloudGroup!: THREE.Group;
  private stream!: THREE.Group;

  private state!: GameState;
  private joystick: JoystickState = {
    active: false, startX: 0, startY: 0, dx: 0, dy: 0, touchId: null
  };
  private camState: CameraState = {
    yaw: 0, pitch: 0.25, touchStartX: 0, touchStartY: 0, touchId: null
  };

  private nearbyComponent: string | null = null;
  private isQuizOpen = false;
  private playerSpeed = 6.5;
  private playerPos = { x: 0, z: 6 };
  private playerVelocity = { x: 0, z: 0 };
  private isMoving = false;
  private animationId: number = 0;
  private _keys: Record<string, boolean> = {};

  init(playerData: PlayerData): void {
    this.state = {
      player: playerData,
      score: 0,
      collectedParts: [],
      wrongAnswers: [],
      totalQuestions: 0,
      currentQuizTarget: null,
      isGameRunning: true,
      isComplete: false
    };

    this.setupRenderer();
    this.setupScene();
    this.setupLights();
    this.setupCamera();
    this.buildGameWorld();
    this.setupControls();
    initInfoClose();
    updateHUD(this.state);
    updateHotbar(this.state.collectedParts);
    this.startGameLoop();
  }

  private setupRenderer(): void {
    const canvas = document.getElementById('three-canvas') as HTMLCanvasElement;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  private setupScene(): void {
    this.scene = new THREE.Scene();
    // Minecraft day sky color
    this.scene.background = new THREE.Color(0x73b4ff);
    this.scene.fog = new THREE.Fog(0x99ccff, 40, 90);
  }

  private setupLights(): void {
    // Bright daytime ambient
    const ambient = new THREE.AmbientLight(0xfff8e8, 1.4);
    this.scene.add(ambient);

    // Main sun directional light
    const sun = new THREE.DirectionalLight(0xfff5cc, 2.2);
    sun.position.set(-30, 40, -30);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 120;
    sun.shadow.camera.left = -40;
    sun.shadow.camera.right = 40;
    sun.shadow.camera.top = 40;
    sun.shadow.camera.bottom = -40;
    sun.shadow.bias = -0.001;
    this.scene.add(sun);

    // Soft sky light from above
    const skyLight = new THREE.HemisphereLight(0x88ccff, 0x44881a, 0.8);
    this.scene.add(skyLight);

    // Water light
    const waterLight = new THREE.PointLight(0x4466ff, 0.5, 15);
    waterLight.position.set(8, 2, 0);
    this.scene.add(waterLight);
  }

  private setupCamera(): void {
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 150);
    this.updateCameraPosition();
  }

  private buildGameWorld(): void {
    const { waveDisplay, markers, cloudGroup, stream } = buildWorld(this.scene);
    this.waveDisplay = waveDisplay;
    this.markers = markers;
    this.cloudGroup = cloudGroup;
    this.stream = stream;

    // Player
    this.player = createMCPlayer();
    this.player.position.set(0, 0, 6);
    this.scene.add(this.player);
  }

  private updateCameraPosition(): void {
    const dist = 5.5;
    const camX = this.playerPos.x + dist * Math.sin(this.camState.yaw) * Math.cos(this.camState.pitch);
    const camY = 2.2 + dist * Math.sin(this.camState.pitch);
    const camZ = this.playerPos.z + dist * Math.cos(this.camState.yaw) * Math.cos(this.camState.pitch);
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(this.playerPos.x, 1.4, this.playerPos.z);
  }

  // ==================== CONTROLS ====================
  private setupControls(): void {
    this.setupJoystick();
    this.setupCameraTouch();
    this.setupButtons();
    this.setupKeyboard();
  }

  private setupJoystick(): void {
    const container = document.getElementById('joystick-container')!;
    const base = document.getElementById('joystick-base')!;
    const thumb = document.getElementById('joystick-thumb')!;
    const maxRadius = 38;

    const onStart = (cx: number, cy: number, id: number) => {
      this.joystick.active = true;
      this.joystick.startX = cx;
      this.joystick.startY = cy;
      this.joystick.touchId = id;
    };
    const onMove = (cx: number, cy: number) => {
      if (!this.joystick.active) return;
      const dx = cx - this.joystick.startX;
      const dy = cy - this.joystick.startY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const clamped = Math.min(dist, maxRadius);
      const angle = Math.atan2(dy, dx);
      this.joystick.dx = Math.cos(angle) * clamped / maxRadius;
      this.joystick.dy = Math.sin(angle) * clamped / maxRadius;
      thumb.style.transform = `translate(${Math.cos(angle) * clamped}px, ${Math.sin(angle) * clamped}px)`;
    };
    const onEnd = () => {
      this.joystick.active = false;
      this.joystick.dx = 0; this.joystick.dy = 0;
      this.joystick.touchId = null;
      thumb.style.transform = 'translate(0,0)';
    };

    container.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const t = e.changedTouches[0];
      onStart(t.clientX, t.clientY, t.identifier);
    }, { passive: false });

    document.addEventListener('touchmove', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === this.joystick.touchId) { e.preventDefault(); onMove(t.clientX, t.clientY); }
      }
    }, { passive: false });

    document.addEventListener('touchend', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.joystick.touchId) onEnd();
      }
    });
  }

  private setupCameraTouch(): void {
    const hud = document.getElementById('game-hud')!;
    hud.addEventListener('touchstart', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.clientX > window.innerWidth * 0.35 && this.camState.touchId === null) {
          const target = e.target as HTMLElement;
          if (target.closest('#controls-right') || target.closest('#quiz-panel') || target.closest('#info-panel')) continue;
          this.camState.touchId = t.identifier;
          this.camState.touchStartX = t.clientX;
          this.camState.touchStartY = t.clientY;
          break;
        }
      }
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === this.camState.touchId) {
          const dx = t.clientX - this.camState.touchStartX;
          const dy = t.clientY - this.camState.touchStartY;
          this.camState.yaw -= dx * 0.004;
          this.camState.pitch = clamp(this.camState.pitch - dy * 0.003, 0.05, 0.9);
          this.camState.touchStartX = t.clientX;
          this.camState.touchStartY = t.clientY;
        }
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.camState.touchId) this.camState.touchId = null;
      }
    });
  }

  private setupButtons(): void {
    const interactBtn = document.getElementById('interact-btn')!;
    const handleInteract = (e?: Event) => {
      if (e) e.preventDefault();
      if (this.nearbyComponent && !this.isQuizOpen) {
        if (!this.state.collectedParts.includes(this.nearbyComponent)) {
          this.openQuiz(this.nearbyComponent);
        } else {
          showInfoPanel(this.nearbyComponent);
        }
      }
    };
    interactBtn.addEventListener('click', handleInteract);
    interactBtn.addEventListener('touchend', (e) => handleInteract(e));

    const infoBtn = document.getElementById('info-btn')!;
    const handleInfo = (e?: Event) => {
      if (e) e.preventDefault();
      if (this.nearbyComponent) showInfoPanel(this.nearbyComponent);
      else if (this.state.collectedParts.length > 0) {
        showInfoPanel(this.state.collectedParts[this.state.collectedParts.length - 1]);
      }
    };
    infoBtn.addEventListener('click', handleInfo);
    infoBtn.addEventListener('touchend', (e) => handleInfo(e));

    document.getElementById('jump-btn')!.addEventListener('touchend', (e) => e.preventDefault());
  }

  private setupKeyboard(): void {
    document.addEventListener('keydown', (e) => {
      this._keys[e.key] = true;
      if ((e.key === 'e' || e.key === 'E') && this.nearbyComponent && !this.isQuizOpen) {
        this.openQuiz(this.nearbyComponent);
      }
    });
    document.addEventListener('keyup', (e) => { this._keys[e.key] = false; });
  }

  // ==================== GAME LOOP ====================
  private startGameLoop(): void {
    const loop = () => {
      this.animationId = requestAnimationFrame(loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.update(dt);
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  private update(dt: number): void {
    if (!this.state.isGameRunning) return;
    const t = this.clock.elapsedTime;

    this.updatePlayerMovement(dt);
    this.updateCamera();
    this.updateMarkers(dt);
    this.updateNearbyDetection();
    this.waveDisplay.update(t);
    this.updateEnvironment(t, dt);
  }

  private updatePlayerMovement(dt: number): void {
    let inputX = this.joystick.dx;
    let inputZ = this.joystick.dy;

    if (this._keys['ArrowLeft'] || this._keys['a'] || this._keys['A']) inputX -= 1;
    if (this._keys['ArrowRight'] || this._keys['d'] || this._keys['D']) inputX += 1;
    if (this._keys['ArrowUp'] || this._keys['w'] || this._keys['W']) inputZ -= 1;
    if (this._keys['ArrowDown'] || this._keys['s'] || this._keys['S']) inputZ += 1;

    const len = Math.sqrt(inputX * inputX + inputZ * inputZ);
    if (len > 1) { inputX /= len; inputZ /= len; }

    const cosYaw = Math.cos(this.camState.yaw);
    const sinYaw = Math.sin(this.camState.yaw);
    const worldX = inputX * cosYaw + inputZ * sinYaw;
    const worldZ = -inputX * sinYaw + inputZ * cosYaw;

    const friction = 0.1;
    this.playerVelocity.x = lerp(this.playerVelocity.x, worldX * this.playerSpeed, 1 - Math.pow(friction, dt * 60));
    this.playerVelocity.z = lerp(this.playerVelocity.z, worldZ * this.playerSpeed, 1 - Math.pow(friction, dt * 60));

    // Avoid walking through stream (rough collision)
    const newX = this.playerPos.x + this.playerVelocity.x * dt;
    const newZ = this.playerPos.z + this.playerVelocity.z * dt;

    // Stream is at x=8, width=5
    const streamMinX = 5.8, streamMaxX = 10.2;
    if (newX > streamMinX && newX < streamMaxX) {
      this.playerVelocity.x = 0;
      this.playerPos.x = this.playerPos.x < (streamMinX + streamMaxX) / 2 ? streamMinX - 0.1 : streamMaxX + 0.1;
    } else {
      this.playerPos.x = clamp(newX, -32, 32);
    }
    this.playerPos.z = clamp(newZ, -32, 32);

    this.player.position.x = lerp(this.player.position.x, this.playerPos.x, 0.35);
    this.player.position.z = lerp(this.player.position.z, this.playerPos.z, 0.35);
    this.player.position.y = 0;

    this.isMoving = len > 0.05;
    if (this.isMoving) {
      const targetAngle = Math.atan2(worldX, worldZ) + Math.PI;
      let diff = targetAngle - this.player.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.player.rotation.y += diff * 0.2;
    }

    (this.player as any).animateWalk?.(this.isMoving, dt);
  }

  private updateCamera(): void {
    this.updateCameraPosition();
  }

  private updateMarkers(dt: number): void {
    this.markers.forEach((marker) => {
      (marker as any).animateMarker?.(dt);
    });
  }

  private updateNearbyDetection(): void {
    if (this.isQuizOpen) return;

    let closest: string | null = null;
    let closestDist = Infinity;
    const threshold = 4.0;

    WAVE_COMPONENTS.forEach(comp => {
      const d = distance2D(this.playerPos.x, this.playerPos.z, comp.position.x, comp.position.z);
      if (d < threshold && d < closestDist) {
        closestDist = d;
        closest = comp.id;
      }
    });

    if (closest !== this.nearbyComponent) {
      this.nearbyComponent = closest;
      if (closest) {
        const comp = WAVE_COMPONENTS.find(c => c.id === closest)!;
        const isCollected = this.state.collectedParts.includes(closest);
        showInteractionPrompt(true, isCollected
          ? `${comp.icon} กด ✋ เพื่อดูข้อมูล`
          : `${comp.icon} กด ✋ เพื่อตอบคำถาม`);
      } else {
        showInteractionPrompt(false);
      }
    }
  }

  private updateEnvironment(t: number, dt: number): void {
    // Clouds drift slowly
    if (this.cloudGroup) {
      this.cloudGroup.position.x = Math.sin(t * 0.04) * 3;
    }

    // Stream ripple animation
    if (this.stream) {
      this.stream.children.forEach((child) => {
        if ((child as any)._rippleZ !== undefined) {
          (child as THREE.Mesh).position.z = ((child as any)._rippleZ + t * 2) % 50 - 25;
        }
      });
    }
  }

  // ==================== QUIZ ====================
  private openQuiz(componentId: string): void {
    if (this.isQuizOpen) return;
    this.isQuizOpen = true;
    showInteractionPrompt(false);

    showQuiz(componentId,
      (correct, id) => {
        this.state.totalQuestions++;
        if (correct) this.state.score += 10;
        else this.state.wrongAnswers.push(id);
        this.state.collectedParts.push(id);
        updateHUD(this.state);
        updateCollectedList(this.state.collectedParts, this.state.wrongAnswers);
        updateHotbar(this.state.collectedParts);

        const marker = this.markers.get(id);
        if (marker) (marker as any).markAsFound?.();
      },
      () => {
        this.isQuizOpen = false;
        if (this.state.collectedParts.length >= WAVE_COMPONENTS.length) {
          setTimeout(() => this.completeGame(), 800);
        }
      }
    );
  }

  private completeGame(): void {
    this.state.isGameRunning = false;
    cancelAnimationFrame(this.animationId);
    import('./ui').then(({ showResultScreen, initResultActions }) => {
      showResultScreen(this.state);
      initResultActions(() => this.restart());
    });
  }

  private restart(): void {
    cancelAnimationFrame(this.animationId);
    this.scene.clear();
    this.markers.clear();
    showScreen('login-screen');
  }

  destroy(): void {
    cancelAnimationFrame(this.animationId);
    this.renderer.dispose();
  }
}
