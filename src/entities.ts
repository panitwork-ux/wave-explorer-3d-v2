
import * as THREE from 'three';
import { WAVE_COMPONENTS, WaveComponent } from './definitions';

// ==================== TERRAIN ====================
export function createMinecraftTerrain(): THREE.Group {
  const group = new THREE.Group();
  const groundSize = 80;
  const blockSize = 2;
  const cols = groundSize / blockSize;

  const groundGeo = new THREE.BoxGeometry(groundSize, blockSize, groundSize);
  const groundMats = [
    new THREE.MeshLambertMaterial({ color: 0x7a5230 }),
    new THREE.MeshLambertMaterial({ color: 0x7a5230 }),
    new THREE.MeshLambertMaterial({ color: 0x5d9e2f }),
    new THREE.MeshLambertMaterial({ color: 0x5a3a1a }),
    new THREE.MeshLambertMaterial({ color: 0x7a5230 }),
    new THREE.MeshLambertMaterial({ color: 0x7a5230 }),
  ];
  const ground = new THREE.Mesh(groundGeo, groundMats);
  ground.position.set(0, -blockSize / 2, 0);
  ground.receiveShadow = true;
  group.add(ground);

  for (let xi = -cols / 2; xi <= cols / 2; xi++) {
    const pts = [
      new THREE.Vector3(xi * blockSize, 0.02, -groundSize / 2),
      new THREE.Vector3(xi * blockSize, 0.02, groundSize / 2)
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x4a7d25, transparent: true, opacity: 0.3 }));
    group.add(line);
  }
  for (let zi = -cols / 2; zi <= cols / 2; zi++) {
    const pts = [
      new THREE.Vector3(-groundSize / 2, 0.02, zi * blockSize),
      new THREE.Vector3(groundSize / 2, 0.02, zi * blockSize)
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x4a7d25, transparent: true, opacity: 0.3 }));
    group.add(line);
  }

  return group;
}

// ==================== TREES ====================
export function createTree(variant: number = 0): THREE.Group {
  const g = new THREE.Group();
  const trunkColors = [0x7c5230, 0x6a4a28, 0x8a5e34];
  const leafColors = [0x2d7a10, 0x3d8e20, 0x257a08];
  const trunkH = 3 + (variant % 2) * 1;
  const leafSize = 2.5 + (variant % 3) * 0.5;

  const trunkGeo = new THREE.BoxGeometry(0.6, trunkH, 0.6);
  const trunkMat = new THREE.MeshLambertMaterial({ color: trunkColors[variant % 3] });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = trunkH / 2;
  trunk.castShadow = true;
  g.add(trunk);

  const leafMat = new THREE.MeshLambertMaterial({ color: leafColors[variant % 3] });
  const sizes = [leafSize * 1.2, leafSize, leafSize * 0.7];
  const yOffsets = [trunkH - 0.5, trunkH + 0.8, trunkH + 1.8];
  sizes.forEach((s, i) => {
    const lGeo = new THREE.BoxGeometry(s, 0.8, s);
    const leaf = new THREE.Mesh(lGeo, leafMat);
    leaf.position.y = yOffsets[i];
    leaf.castShadow = true;
    g.add(leaf);
  });
  return g;
}

// ==================== STREAM ====================
export function createStream(): THREE.Group {
  const g = new THREE.Group();

  const wGeo = new THREE.BoxGeometry(4, 0.15, 60);
  const wMat = new THREE.MeshLambertMaterial({
    color: 0x2456c4,
    transparent: true, opacity: 0.78,
  });
  const water = new THREE.Mesh(wGeo, wMat);
  water.position.set(0, -0.05, 0);
  g.add(water);

  const bedGeo = new THREE.BoxGeometry(5, 0.5, 62);
  const bedMat = new THREE.MeshLambertMaterial({ color: 0x6a8040 });
  const bed = new THREE.Mesh(bedGeo, bedMat);
  bed.position.set(0, -0.4, 0);
  g.add(bed);

  for (let i = 0; i < 6; i++) {
    const z = -25 + i * 10;
    const rippleGeo = new THREE.BoxGeometry(3.5, 0.05, 0.2);
    const rippleMat = new THREE.MeshBasicMaterial({ color: 0x6688ff, transparent: true, opacity: 0.5 });
    const ripple = new THREE.Mesh(rippleGeo, rippleMat);
    ripple.position.set(0, 0.05, z);
    (ripple as any)._rippleZ = z;
    g.add(ripple);
  }

  return g;
}

// ==================== FLOATING WAVE DISPLAY ====================
export function createFloatingWaveDisplay(): { group: THREE.Group; update: (t: number) => void } {
  const group = new THREE.Group();

  const amplitude = 1.8;
  const waveLength = 28;
  const segments = 160;

  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * waveLength - waveLength / 2;
    const y = amplitude * Math.sin(2 * Math.PI * (x / 8));
    points.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  const tubeGeo = new THREE.TubeGeometry(curve, 200, 0.07, 8, false);
  const tubeMat = new THREE.MeshPhongMaterial({
    color: 0x00eeff, emissive: 0x004466, shininess: 80,
    transparent: true, opacity: 0.95
  });
  const waveTube = new THREE.Mesh(tubeGeo, tubeMat);
  group.add(waveTube);

  const eqGeo = new THREE.BoxGeometry(waveLength, 0.06, 0.06);
  const eqMat = new THREE.MeshBasicMaterial({ color: 0x88aacc, transparent: true, opacity: 0.6 });
  group.add(new THREE.Mesh(eqGeo, eqMat));

  const orbPositions = [
    { x: -waveLength / 2 + 2, y: amplitude, color: 0xff3333 },
    { x: -waveLength / 2 + 10, y: -amplitude, color: 0x3388ff },
    { x: 2, y: amplitude, color: 0xff3333 },
    { x: 10, y: -amplitude, color: 0x3388ff },
  ];
  orbPositions.forEach(orb => {
    const oGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const oMat = new THREE.MeshPhongMaterial({ color: orb.color, emissive: orb.color, emissiveIntensity: 0.5 });
    const o = new THREE.Mesh(oGeo, oMat);
    o.position.set(orb.x, orb.y, 0);
    group.add(o);
  });

  const arrGeo = new THREE.BoxGeometry(0.07, amplitude, 0.07);
  const arrMat = new THREE.MeshBasicMaterial({ color: 0xffcc00 });
  const arr = new THREE.Mesh(arrGeo, arrMat);
  arr.position.set(-waveLength / 2 + 6, amplitude / 2, 0);
  group.add(arr);

  const ahGeo = new THREE.ConeGeometry(0.18, 0.4, 8);
  const ahMat = new THREE.MeshBasicMaterial({ color: 0xffcc00 });
  const ah = new THREE.Mesh(ahGeo, ahMat);
  ah.position.set(-waveLength / 2 + 6, amplitude + 0.2, 0);
  group.add(ah);
  const ah2 = new THREE.Mesh(ahGeo, ahMat);
  ah2.rotation.z = Math.PI;
  ah2.position.set(-waveLength / 2 + 6, -0.2, 0);
  group.add(ah2);

  const wlGeo = new THREE.BoxGeometry(8, 0.07, 0.07);
  const wlMat = new THREE.MeshBasicMaterial({ color: 0xff8800 });
  const wl = new THREE.Mesh(wlGeo, wlMat);
  wl.position.set(-waveLength / 2 + 8, amplitude + 0.5, 0);
  group.add(wl);

  const aLabel = createTextSprite('A', 0xffcc00, 56);
  aLabel.position.set(-waveLength / 2 + 7.2, amplitude / 2, 0);
  group.add(aLabel);

  const lLabel = createTextSprite('λ', 0xff8800, 56);
  lLabel.position.set(-waveLength / 2 + 8, amplitude + 1.0, 0);
  group.add(lLabel);

  const boardGeo = new THREE.BoxGeometry(waveLength + 3, amplitude * 2 + 3.5, 0.2);
  const boardMat = new THREE.MeshLambertMaterial({ color: 0x0a1a30, transparent: true, opacity: 0.5 });
  const board = new THREE.Mesh(boardGeo, boardMat);
  board.position.z = -0.15;
  group.add(board);

  const frameGeo = new THREE.BoxGeometry(waveLength + 3.4, amplitude * 2 + 3.9, 0.15);
  const frameMat = new THREE.MeshLambertMaterial({ color: 0x2a4a6a });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.z = -0.32;
  group.add(frame);

  const particleCount = 60;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * waveLength;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * (amplitude * 2 + 2);
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x00eeff, size: 0.08, transparent: true, opacity: 0.6 });
  group.add(new THREE.Points(pGeo, pMat));

  group.position.set(0, 9, 0);

  function update(t: number) {
    group.position.y = 9 + Math.sin(t * 0.4) * 0.3;
    group.rotation.y = Math.sin(t * 0.15) * 0.08;
  }

  return { group, update };
}

// ==================== MC MARKER ====================
export function createMCMarker(component: WaveComponent): THREE.Group {
  const group = new THREE.Group();
  const col = component.color;

  const postGeo = new THREE.BoxGeometry(0.25, 3.5, 0.25);
  const postMat = new THREE.MeshLambertMaterial({ color: 0x7c5230 });
  const post = new THREE.Mesh(postGeo, postMat);
  post.position.y = 1.75;
  post.castShadow = true;
  group.add(post);

  const signGeo = new THREE.BoxGeometry(3.2, 2.0, 0.2);
  const signMats = [
    new THREE.MeshLambertMaterial({ color: 0x9c7a3c }),
    new THREE.MeshLambertMaterial({ color: 0x9c7a3c }),
    new THREE.MeshLambertMaterial({ color: 0xb08040 }),
    new THREE.MeshLambertMaterial({ color: 0x8a6a2c }),
    new THREE.MeshLambertMaterial({ color: 0x1a1a1a }),
    new THREE.MeshLambertMaterial({ color: 0x9c7a3c }),
  ];
  const sign = new THREE.Mesh(signGeo, signMats);
  sign.position.y = 4.0;
  sign.castShadow = true;
  group.add(sign);

  const qSprite = createTextSprite('❓', 0xffcc00, 80);
  qSprite.position.set(0, 4.6, 0.2);
  qSprite.scale.set(2.0, 1.5, 1);
  group.add(qSprite);

  const iconSprite = createTextSprite(component.icon, col, 52);
  iconSprite.position.set(0, 5.5, 0);
  iconSprite.scale.set(1.5, 1.5, 1);
  group.add(iconSprite);

  const ringGeo = new THREE.TorusGeometry(0.5, 0.06, 8, 24);
  const ringMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.05;
  ring.rotation.x = -Math.PI / 2;
  group.add(ring);

  const discGeo = new THREE.CircleGeometry(0.8, 16);
  const discMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.01;
  group.add(disc);

  const light = new THREE.PointLight(col, 0.8, 6);
  light.position.y = 4;
  group.add(light);

  let t = 0;
  (group as any).animateMarker = (dt: number) => {
    t += dt;
    ring.scale.set(1 + Math.sin(t * 3) * 0.15, 1 + Math.sin(t * 3) * 0.15, 1);
    ringMat.opacity = 0.5 + Math.sin(t * 3) * 0.3;
    discMat.opacity = 0.1 + Math.sin(t * 2) * 0.1;
    light.intensity = 0.6 + Math.sin(t * 2) * 0.4;
    iconSprite.position.y = 5.5 + Math.sin(t * 2) * 0.2;
  };

  (group as any).markAsFound = () => {
    group.remove(qSprite);
    const checkSprite = createTextSprite('✓', 0x88ff44, 80);
    checkSprite.position.set(0, 4.6, 0.2);
    checkSprite.scale.set(2.0, 1.5, 1);
    group.add(checkSprite);
    ringMat.color.set(0x88ff44);
    light.color.set(0x88ff44);
  };

  return group;
}

// ==================== INFO SIGN ====================
export function createInfoSign(component: WaveComponent): THREE.Group {
  const g = new THREE.Group();
  const boardGeo = new THREE.BoxGeometry(4.0, 2.2, 0.18);
  const boardMats = [
    new THREE.MeshLambertMaterial({ color: 0x2a1a0a }),
    new THREE.MeshLambertMaterial({ color: 0x2a1a0a }),
    new THREE.MeshLambertMaterial({ color: 0x3a2a0a }),
    new THREE.MeshLambertMaterial({ color: 0x1a0a00 }),
    new THREE.MeshLambertMaterial({ color: 0x0a0a1a }),
    new THREE.MeshLambertMaterial({ color: 0x2a1a0a }),
  ];
  const board = new THREE.Mesh(boardGeo, boardMats);
  board.castShadow = true;
  g.add(board);

  const lines = component.labelOnSign.split('\n');
  const thLine = createTextSprite(lines[0] || component.nameTh, component.color, 44);
  thLine.position.set(0, 0.5, 0.12);
  thLine.scale.set(3.8, 1.1, 1);
  g.add(thLine);

  if (lines[1]) {
    const enLine = createTextSprite(lines[1], 0xaaaaaa, 30);
    enLine.position.set(0, -0.05, 0.12);
    enLine.scale.set(3.5, 0.8, 1);
    g.add(enLine);
  }
  if (lines[2]) {
    const fmLine = createTextSprite(lines[2], 0xffcc00, 30);
    fmLine.position.set(0, -0.6, 0.12);
    fmLine.scale.set(3.5, 0.8, 1);
    g.add(fmLine);
  }

  [-1.6, 1.6].forEach(xOff => {
    const postGeo = new THREE.BoxGeometry(0.15, 1.8, 0.15);
    const postMat = new THREE.MeshLambertMaterial({ color: 0x7c5230 });
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(xOff, -1.8, 0);
    g.add(post);
  });

  g.position.y = 2.0;
  return g;
}

// ==================== PLAYER ====================
export function createMCPlayer(): THREE.Group {
  const g = new THREE.Group();

  const skinColor = 0xffcc99;
  const shirtColor = 0x4488cc;
  const pantsColor = 0x336699;
  const shoeColor = 0x553300;

  const headGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
  const headMat = new THREE.MeshLambertMaterial({ color: skinColor });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 1.7;
  head.castShadow = true;
  g.add(head);

  const bodyGeo = new THREE.BoxGeometry(0.75, 0.9, 0.4);
  const bodyMat = new THREE.MeshLambertMaterial({ color: shirtColor });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 1.0;
  body.castShadow = true;
  g.add(body);

  const armGeo = new THREE.BoxGeometry(0.32, 0.9, 0.32);
  const armMat = new THREE.MeshLambertMaterial({ color: shirtColor });
  const lArm = new THREE.Mesh(armGeo, armMat);
  lArm.position.set(-0.535, 1.0, 0);
  lArm.castShadow = true;
  g.add(lArm);
  (g as any)._lArm = lArm;

  const rArm = new THREE.Mesh(armGeo, armMat);
  rArm.position.set(0.535, 1.0, 0);
  rArm.castShadow = true;
  g.add(rArm);
  (g as any)._rArm = rArm;

  const legGeo = new THREE.BoxGeometry(0.35, 0.9, 0.35);
  const legMat = new THREE.MeshLambertMaterial({ color: pantsColor });
  const lLeg = new THREE.Mesh(legGeo, legMat);
  lLeg.position.set(-0.2, 0.25, 0);
  lLeg.castShadow = true;
  g.add(lLeg);
  (g as any)._lLeg = lLeg;

  const rLeg = new THREE.Mesh(legGeo, legMat);
  rLeg.position.set(0.2, 0.25, 0);
  rLeg.castShadow = true;
  g.add(rLeg);
  (g as any)._rLeg = rLeg;

  const shoeMat = new THREE.MeshLambertMaterial({ color: shoeColor });
  const shoeGeo = new THREE.BoxGeometry(0.35, 0.2, 0.4);
  const lShoe = new THREE.Mesh(shoeGeo, shoeMat);
  lShoe.position.set(-0.2, -0.18, 0.04);
  g.add(lShoe);
  const rShoe = new THREE.Mesh(shoeGeo, shoeMat);
  rShoe.position.set(0.2, -0.18, 0.04);
  g.add(rShoe);

  const shadowGeo = new THREE.CircleGeometry(0.38, 8);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.29;
  g.add(shadow);

  let walkT = 0;
  (g as any).animateWalk = (isMoving: boolean, dt: number) => {
    if (isMoving) {
      walkT += dt * 8;
      const swing = Math.sin(walkT) * 0.5;
      lArm.rotation.x = swing;
      rArm.rotation.x = -swing;
      lLeg.rotation.x = -swing;
      rLeg.rotation.x = swing;
      g.position.y = Math.abs(Math.sin(walkT * 2)) * 0.04;
    } else {
      lArm.rotation.x *= 0.85;
      rArm.rotation.x *= 0.85;
      lLeg.rotation.x *= 0.85;
      rLeg.rotation.x *= 0.85;
      g.position.y *= 0.85;
    }
  };

  return g;
}

// ==================== ENVIRONMENT ====================
export function createBush(): THREE.Mesh {
  const geo = new THREE.BoxGeometry(1.0, 0.8, 1.0);
  const mat = new THREE.MeshLambertMaterial({ color: 0x257a08 });
  const b = new THREE.Mesh(geo, mat);
  b.position.y = 0.4;
  b.castShadow = true;
  return b;
}

export function createFlower(color: number): THREE.Group {
  const g = new THREE.Group();
  const stemGeo = new THREE.BoxGeometry(0.05, 0.4, 0.05);
  const stemMat = new THREE.MeshLambertMaterial({ color: 0x44aa22 });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.position.y = 0.2;
  g.add(stem);
  const bloomGeo = new THREE.BoxGeometry(0.3, 0.3, 0.05);
  const bloomMat = new THREE.MeshLambertMaterial({ color });
  const bloom = new THREE.Mesh(bloomGeo, bloomMat);
  bloom.position.y = 0.45;
  g.add(bloom);
  return g;
}

export function createRock(): THREE.Mesh {
  const geo = new THREE.BoxGeometry(0.7 + Math.random() * 0.5, 0.4 + Math.random() * 0.3, 0.6 + Math.random() * 0.4);
  const mat = new THREE.MeshLambertMaterial({ color: 0x888888 });
  const r = new THREE.Mesh(geo, mat);
  r.rotation.y = Math.random() * Math.PI;
  r.position.y = 0.15;
  r.castShadow = true;
  return r;
}

export function createCloud(scale: number = 1): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: 0xfafafa, transparent: true, opacity: 0.92 });
  const positions = [
    [0, 0, 0, 2.5, 1.4, 1.6],
    [1.6, 0.3, 0, 2.0, 1.2, 1.4],
    [-1.5, 0.2, 0, 1.8, 1.0, 1.3],
    [0, 0.4, 0, 1.4, 0.9, 1.2],
  ];
  positions.forEach(([x, y, z, w, h, d]) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    g.add(m);
  });
  g.scale.setScalar(scale);
  return g;
}

export function createSun(): THREE.Group {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(4, 4, 0.5);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffee44 });
  g.add(new THREE.Mesh(geo, mat));
  for (let i = 0; i < 8; i++) {
    const rGeo = new THREE.BoxGeometry(0.4, 1.5, 0.3);
    const rMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
    const r = new THREE.Mesh(rGeo, rMat);
    const angle = (i / 8) * Math.PI * 2;
    r.position.set(Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 0);
    r.rotation.z = angle;
    g.add(r);
  }
  return g;
}

// ==================== SPRITE HELPERS ====================
export function createTextSprite(text: string, color: number, fontSize: number = 48): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  const hex = '#' + color.toString(16).padStart(6, '0');
  ctx.fillStyle = hex;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  ctx.fillText(text, 256, 128);

  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3, 1.5, 1);
  return sprite;
}

// ==================== WORLD BUILDER ====================
export function buildWorld(scene: THREE.Scene): {
  waveDisplay: { group: THREE.Group; update: (t: number) => void };
  markers: Map<string, THREE.Group>;
  treeGroup: THREE.Group;
  cloudGroup: THREE.Group;
  stream: THREE.Group;
} {
  const terrain = createMinecraftTerrain();
  scene.add(terrain);

  const stream = createStream();
  stream.position.set(8, 0, 0);
  scene.add(stream);

  const waveDisplay = createFloatingWaveDisplay();
  scene.add(waveDisplay.group);

  const treeGroup = new THREE.Group();
  const treePositions = [
    [-18, -20], [-22, -10], [-20, 5], [-16, 14], [-24, 22],
    [16, -22], [20, -12], [22, 8], [18, 18], [24, 26],
    [-8, -26], [8, -26], [-4, 26], [4, 28],
    [-28, -5], [28, -5], [-28, 10], [28, 12],
    [12, 20], [-12, -18], [26, 0], [-26, 0],
  ];
  treePositions.forEach(([x, z], i) => {
    const tree = createTree(i % 3);
    tree.position.set(x, 0, z);
    treeGroup.add(tree);
  });
  scene.add(treeGroup);

  const bushPositions = [
    [-5, -15], [5, -15], [-10, 10], [10, 10], [-3, 20], [3, -20],
    [-15, 5], [15, -5], [-18, -15], [18, 15],
  ];
  bushPositions.forEach(([x, z]) => {
    const b = createBush();
    b.position.set(x, 0, z);
    scene.add(b);
  });

  const flowerColors = [0xff4444, 0xff88ff, 0xffee44, 0x88ffff, 0xff8844];
  for (let i = 0; i < 30; i++) {
    const f = createFlower(flowerColors[i % 5]);
    f.position.set(
      (Math.random() - 0.5) * 50,
      0,
      (Math.random() - 0.5) * 50
    );
    scene.add(f);
  }

  const rockPositions = [[-12, -8], [12, 8], [-6, 18], [6, -18], [-20, -20], [20, 20]];
  rockPositions.forEach(([x, z]) => {
    const r = createRock();
    r.position.set(x, 0, z);
    scene.add(r);
  });

  const cloudGroup = new THREE.Group();
  const cloudData = [
    [0, 22, -5, 1.2], [-15, 20, 5, 1.0], [15, 24, -10, 1.4],
    [5, 21, 15, 0.9], [-8, 23, -18, 1.1], [20, 25, 10, 0.8],
  ];
  cloudData.forEach(([x, y, z, s]) => {
    const cloud = createCloud(s);
    cloud.position.set(x, y, z);
    cloudGroup.add(cloud);
  });
  scene.add(cloudGroup);

  const sun = createSun();
  sun.position.set(-30, 40, -30);
  scene.add(sun);

  const markers = new Map<string, THREE.Group>();
  WAVE_COMPONENTS.forEach(comp => {
    const marker = createMCMarker(comp);
    marker.position.set(comp.position.x, 0, comp.position.z);
    scene.add(marker);
    markers.set(comp.id, marker);

    const infoSign = createInfoSign(comp);
    infoSign.position.set(comp.position.x + 2.2, 0, comp.position.z + 0.5);
    infoSign.rotation.y = -0.4;
    scene.add(infoSign);
    (marker as any)._infoSign = infoSign;
  });

  return { waveDisplay, markers, treeGroup, cloudGroup, stream };
}
