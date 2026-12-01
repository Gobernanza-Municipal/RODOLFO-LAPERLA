import * as THREE from 'three';
import { addBox, addCyl, addAO } from './map.three.parts.js';

export function addSculptedVehicle(parent, P, x, y, z, isBus, colorHex, dir = 1) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  if (dir < 0) g.rotation.y = Math.PI;
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.14, metalness: 0.58, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.75 });
  const len = isBus ? 11.2 : 5.0;
  const wid = isBus ? 2.85 : 2.15;
  addAO(g, P, 0, 0, 0, len + 2.4, wid + 1.8);

  const sh = new THREE.Shape();
  if (isBus) {
    sh.moveTo(-5.5, 0.55); sh.lineTo(5.3, 0.55); sh.lineTo(5.55, 1.5); sh.lineTo(5.2, 3.85);
    sh.lineTo(-5.35, 3.85); sh.lineTo(-5.5, 0.55);
  } else {
    sh.moveTo(-2.45, 0.5); sh.lineTo(2.45, 0.5); sh.lineTo(2.5, 1.15); sh.lineTo(1.55, 1.38);
    sh.lineTo(0.75, 2.25); sh.lineTo(-1.15, 2.25); sh.lineTo(-1.95, 1.42); sh.lineTo(-2.45, 1.25); sh.closePath();
  }
  const extrude = new THREE.ExtrudeGeometry(sh, { depth: wid - 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 });
  extrude.translate(0, 0, -(wid - 0.16) / 2);
  const body = new THREE.Mesh(extrude, bodyMat);
  body.castShadow = true; body.receiveShadow = true;
  g.add(body);

  if (isBus) {
    addBox(g, 9.6, 1.25, wid + 0.04, P.windshield, -0.1, 2.65, 0);
    addBox(g, 0.25, 1.35, wid - 0.3, P.windshield, 5.4, 2.6, 0, 0, 0, -0.14);
    addBox(g, 2.8, 0.36, 1.7, P.white, -1.0, 4.05, 0);
  } else {
    addBox(g, 2.35, 0.78, wid - 0.08, P.windshield, -0.2, 1.78, 0);
  }
  const wx = isBus ? 3.5 : 1.52;
  [-wx, wx].forEach((px) => [-wid / 2 + 0.06, wid / 2 - 0.06].forEach((pz) => {
    addCyl(g, 0.56, 0.56, 0.40, P.asphalt, px, 0.56, pz, 14, Math.PI / 2);
    addCyl(g, 0.30, 0.30, 0.44, P.steel, px, 0.56, pz, 10, Math.PI / 2);
  }));
  addBox(g, 0.16, 0.32, wid - 0.45, P.led, len / 2 + 0.04, 0.98, 0);
  addBox(g, 0.16, 0.28, wid - 0.55, P.redLight, -len / 2 - 0.04, 1.02, 0);
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(6.2, wid + 0.9), P.glowMat);
  beam.rotation.x = -Math.PI / 2; beam.position.set(len / 2 + 3.1, 0.14, 0);
  g.add(beam);
  parent.add(g);
  return g;
}

export function addPalmTree(parent, P, x, y, z, scale = 1, anims = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addAO(g, P, 0, 0, 0, 6.2 * scale, 6.2 * scale);
  const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.4 * scale, 3.6 * scale, 0.2 * scale), new THREE.Vector3(0.1 * scale, 7.6 * scale, -0.1 * scale)];
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.36 * scale, 7, false), P.wood);
  trunk.castShadow = true;
  g.add(trunk);
  const crown = new THREE.Group();
  crown.position.set(0.1 * scale, 7.6 * scale, -0.1 * scale);
  for (let i = 0; i < 7; i += 1) {
    const ang = (i / 7) * Math.PI * 2;
    const frond = new THREE.Group();
    frond.rotation.y = ang;
    addBox(frond, 3.8 * scale, 0.12 * scale, 0.85 * scale, i % 2 ? P.steelGreen : P.grass, 1.8 * scale, 0.2 * scale, 0, 0, 0, -0.28);
    addBox(frond, 2.2 * scale, 0.10 * scale, 0.65 * scale, P.grass, 4.3 * scale, -0.65 * scale, 0, 0, 0, -0.68);
    crown.add(frond);
  }
  g.add(crown);
  parent.add(g);
  if (anims) {
    const ph = (x + z) * 0.15;
    anims.push((t) => { crown.rotation.z = Math.sin(t * 1.5 + ph) * 0.06; });
  }
}

export function addDetailedHouse(parent, P, x, y, z, w, h, d, wallHex, useBrick = false) {
  addAO(parent, P, x, y, z, w + 7.5, d + 7.5);
  const wall = useBrick ? P.brick : new THREE.MeshStandardMaterial({ color: wallHex, map: P.concrete.map, roughness: 0.78, metalness: 0.04 });
  const frontDir = z > 0 ? -1 : 1;
  const frontZ = z + frontDir * (d / 2);
  addBox(parent, w, h, d, wall, x, y + h / 2, z);
  addBox(parent, w + 0.3, 1.6, d + 0.3, P.concreteDark, x, y + 0.8, z);
  addBox(parent, w + 1.0, 0.7, d + 1.0, P.concrete, x, y + h + 0.35, z);
  addBox(parent, w + 0.7, 1.2, 0.38, wall, x, y + h + 1.2, frontZ);
  [0.74, 0.30].forEach((ry) => {
    addBox(parent, w * 0.76, h * 0.21, 0.28, P.white, x, y + h * ry, frontZ + frontDir * 0.06);
    addBox(parent, w * 0.70, h * 0.17, 0.34, P.glass, x, y + h * ry, frontZ + frontDir * 0.08);
  });
  addBox(parent, 2.7, 4.0, 0.34, P.wood, x - w * 0.26, y + 2.0, frontZ + frontDir * 0.08);
}
