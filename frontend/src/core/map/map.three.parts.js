import * as THREE from 'three';
import { makeAsphaltTex, makeConcreteTex, makeBrickTex, makeWaterTex, makePitchTex, makeMeshTex, makeRadialTex } from './map.three.tex.js';
import { makeScoreboardTex, makeMiradorSignTex } from './map.three.env.js';

export function createPalette() {
  const std = (color, roughness = 0.72, metalness = 0.1, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const phys = (color, roughness, metalness, clearcoat, extra = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat, clearcoatRoughness: 0.08, envMapIntensity: 1.45, ...extra });
  const waterTex = makeWaterTex();
  const concreteTex = makeConcreteTex();
  const asphaltTex = makeAsphaltTex();
  const brickTex = makeBrickTex();
  return {
    waterTex,
    asphalt: new THREE.MeshStandardMaterial({ map: asphaltTex, bumpMap: asphaltTex, bumpScale: 0.22, roughness: 0.86, metalness: 0.08 }),
    concrete: new THREE.MeshStandardMaterial({ map: concreteTex, bumpMap: concreteTex, bumpScale: 0.16, roughness: 0.78, metalness: 0.06 }),
    concreteDark: std(0x475569, 0.82, 0.16, { map: concreteTex, bumpMap: concreteTex, bumpScale: 0.14 }),
    brick: new THREE.MeshStandardMaterial({ map: brickTex, bumpMap: brickTex, bumpScale: 0.22, roughness: 0.84, metalness: 0.04 }),
    track: std(0xc2410c, 0.76, 0.05, { map: concreteTex }),
    navy: phys(0x04213c, 0.26, 0.35, 0.6),
    cyan: phys(0x14b8c4, 0.22, 0.30, 0.75),
    steel: phys(0x64748b, 0.22, 0.88, 0.45),
    steelGreen: phys(0x15803d, 0.28, 0.35, 0.55),
    steelLight: phys(0x38bdf8, 0.26, 0.48, 0.7),
    gold: phys(0xf5b800, 0.18, 0.85, 0.65),
    yellow: phys(0xf59e0b, 0.30, 0.30, 0.8),
    redLight: std(0xef4444, 0.18, 0.2, { emissive: 0xdc2626, emissiveIntensity: 1.4 }),
    greenLight: std(0x22c55e, 0.18, 0.2, { emissive: 0x16a34a, emissiveIntensity: 1.4 }),
    white: std(0xf8fafc, 0.52, 0.06),
    glass: phys(0x0b1629, 0.04, 0.25, 1.0, { reflectivity: 1.0, envMapIntensity: 2.1 }),
    windshield: phys(0x38bdf8, 0.05, 0.35, 1.0, { transparent: true, opacity: 0.84, envMapIntensity: 2.0 }),
    water: phys(0x0284c7, 0.05, 0.28, 1.0, { map: waterTex, bumpMap: waterTex, bumpScale: 0.24, transparent: true, opacity: 0.90, envMapIntensity: 1.9 }),
    grass: std(0x22c55e, 0.86, 0.02),
    wood: std(0x78350f, 0.82, 0.04),
    led: std(0xfef08a, 0.14, 0.1, { emissive: 0xfde047, emissiveIntensity: 1.8 }),
    scoreboard: new THREE.MeshStandardMaterial({ map: makeScoreboardTex(), emissive: 0xffffff, emissiveMap: makeScoreboardTex(), emissiveIntensity: 0.72, roughness: 0.22 }),
    miradorSign: new THREE.MeshStandardMaterial({ map: makeMiradorSignTex(), roughness: 0.35, metalness: 0.25 }),
    pitch: new THREE.MeshStandardMaterial({ map: makePitchTex(), roughness: 0.82, metalness: 0.02 }),
    geomalla: new THREE.MeshStandardMaterial({ map: makeMeshTex(), transparent: true, side: THREE.DoubleSide, roughness: 0.34, metalness: 0.82 }),
    aoMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(5,12,8,0.56)', 'rgba(5,12,8,0)'), transparent: true, depthWrite: false }),
    glowMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(254,240,138,0.78)', 'rgba(254,240,138,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    beamMat: new THREE.MeshBasicMaterial({ color: 0xfef9c3, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  };
}

export function addAO(parent, P, x, y, z, rx, rz) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), P.aoMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y + 0.09, z);
  parent.add(m);
}

export function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addCyl(parent, rt, rb, h, mat, x, y, z, segs = 12, rx = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, 0, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addTree(parent, P, x, y, z, scale = 1, blossom = null, anims = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addAO(g, P, 0, 0, 0, 7.4 * scale, 7.4 * scale);
  addCyl(g, 0.34 * scale, 0.58 * scale, 4.4 * scale, P.wood, 0, 2.2 * scale, 0, 8);
  const canopy = new THREE.Group();
  const f1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.85 * scale, 1), P.steelGreen);
  f1.position.set(0, 5.3 * scale, 0); f1.castShadow = true; f1.receiveShadow = true;
  const f2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.15 * scale, 1), P.grass);
  f2.position.set(1.15 * scale, 6.45 * scale, -0.7 * scale); f2.castShadow = true;
  canopy.add(f1, f2);
  if (blossom) {
    const bm = new THREE.MeshStandardMaterial({ color: blossom, roughness: 0.55 });
    const f3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.35 * scale, 0), bm);
    f3.position.set(-0.8 * scale, 6.8 * scale, 0.6 * scale);
    canopy.add(f3);
  }
  g.add(canopy);
  parent.add(g);
  if (anims) {
    const ph = (x + z) * 0.2;
    anims.push((t) => { canopy.rotation.z = Math.sin(t * 1.7 + ph) * 0.045; });
  }
}

export function addLamp(parent, P, x, y, z, dirZ = 1) {
  addCyl(parent, 0.42, 0.55, 0.9, P.concreteDark, x, y + 0.45, z, 8);
  addCyl(parent, 0.16, 0.28, 9.2, P.steel, x, y + 4.8, z, 8);
  addBox(parent, 0.26, 0.26, 2.7, P.steel, x, y + 9.2, z - dirZ * 1.15);
  addBox(parent, 0.75, 0.32, 1.35, P.led, x, y + 9.05, z - dirZ * 2.15);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 5.8), P.glowMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(x, y + 8.8, z - dirZ * 2.15);
  parent.add(halo);
}

export function addPerson(parent, P, x, y, z, shirtHex, helmet = false) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const shirt = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.65 });
  addCyl(g, 0.12, 0.11, 0.72, P.asphalt, -0.13, 0.36, 0, 6);
  addCyl(g, 0.12, 0.11, 0.72, P.asphalt, 0.13, 0.36, 0, 6);
  addCyl(g, 0.26, 0.30, 0.82, shirt, 0, 1.10, 0, 8);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 }));
  head.position.set(0, 1.74, 0); head.castShadow = true;
  g.add(head);
  if (helmet) addCyl(g, 0.28, 0.32, 0.18, P.yellow, 0, 1.92, 0, 8);
  parent.add(g);
  return g;
}
