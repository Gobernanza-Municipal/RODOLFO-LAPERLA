import * as THREE from 'three';
import { addBox, addCyl, addTree, addLamp, addPerson, addAO } from './map.three.parts.js';
import { addSculptedVehicle, addDetailedHouse, addPalmTree } from './map.three.details.js';

export function buildVideovigilancia(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (16 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 118, 92);
  addBox(g, 108, 1.4, 22, P.asphalt, 0, 0.7, 0);
  addBox(g, 22, 1.4, 84, P.asphalt, 0, 0.7, 0);
  addBox(g, 26, 2.0, 26, P.concrete, 24, 1.0, 22);
  addBox(g, 16, 10.5, 14, P.navy, 24, 7.2, 22);
  addBox(g, 18, 1.6, 16, P.redLight, 24, 13.2, 22);
  addBox(g, 12, 4.2, 14.4, P.glass, 24, 7.6, 22);
  addCyl(g, 0.45, 0.65, 22, P.steel, -20, 11.5, -18, 10);
  addBox(g, 26, 1.4, 1.6, P.navy, -7, 22.0, -18);
  const cam = new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 12), P.cyan);
  cam.position.set(-20, 23.4, -18);
  g.add(cam);
  if (anims) anims.push((t) => { cam.scale.setScalar(0.9 + Math.sin(t * 4) * 0.18); });
  addSculptedVehicle(g, P, -28, 1.4, 5, false, 0xf5b800, 1);
  addSculptedVehicle(g, P, 5, 1.4, -26, true, 0x0d5e8c, -1);
  addLamp(g, P, -32, 1.4, 16, 1);
  addLamp(g, P, 32, 1.4, -16, -1);
  return g;
}

export function buildUnidadVecinal(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 128, 96);
  addBox(g, 114, 1.5, 82, P.grass, 0, 0.75, 0);
  addBox(g, 48, 0.6, 42, P.concrete, 0, 1.6, 0);
  addCyl(g, 8.5, 9.2, 1.4, P.concreteDark, 0, 2.2, 0, 16);
  addCyl(g, 6.2, 6.6, 1.2, P.gold, 0, 8.4, 0, 12);
  [[-4, -4], [4, -4], [-4, 4], [4, 4]].forEach(([px, pz]) => addCyl(g, 0.45, 0.55, 5.8, P.navy, px, 5.2, pz, 8));
  [[-36, -24], [36, -24], [-36, 24], [36, 24]].forEach(([hx, hz]) =>
    addDetailedHouse(g, P, hx, 1.5, hz, 26, 16, 15, 0xf8fafc, hx < 0)
  );
  [[-16, -24], [16, 24]].forEach(([tx, tz]) => addTree(g, P, tx, 1.5, tz, 1.0, 0x22c55e, anims));
  addLamp(g, P, -20, 1.5, 12, 1);
  addLamp(g, P, 20, 1.5, -12, -1);
  addPerson(g, P, -6, 1.9, 10, 0xf5b800);
  addPerson(g, P, 8, 1.9, -10, 0x14b8c4);
  return g;
}

export function buildParqueHeroes(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-12 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 116, 86);
  addBox(g, 100, 1.4, 72, P.grass, 0, 0.7, 0);
  addBox(g, 78, 0.6, 12, P.concrete, 0, 1.6, 0);
  addBox(g, 12, 0.6, 56, P.concrete, 0, 1.6, 0);
  addBox(g, 16, 2.0, 16, P.concreteDark, 0, 2.5, 0);
  addBox(g, 10, 2.4, 10, P.navy, 0, 4.7, 0);
  addCyl(g, 1.4, 2.8, 18.0, P.white, 0, 14.8, 0, 4);
  addBox(g, 2.6, 2.6, 2.6, P.gold, 0, 24.8, 0);
  [[-32, -20], [32, -20], [-32, 20], [32, 20]].forEach(([px, pz]) => addPalmTree(g, P, px, 1.4, pz, 1.0, anims));
  addLamp(g, P, -22, 1.4, -12, 1);
  addLamp(g, P, 22, 1.4, 12, -1);
  addPerson(g, P, -10, 1.9, 4, 0x38bdf8);
  return g;
}

export function buildParqueGrau(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (5 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 114, 86);
  addBox(g, 98, 1.4, 72, P.grass, 0, 0.7, 0);
  addCyl(g, 14, 15, 0.8, P.concrete, -14, 1.8, 0, 18);
  addCyl(g, 3.2, 4.0, 7.0, P.navy, -14, 5.7, 0, 12);
  addCyl(g, 1.6, 1.8, 3.2, P.gold, -14, 10.8, 0, 12);
  addBox(g, 20, 9.5, 16, P.navy, 24, 6.2, 8);
  addBox(g, 22, 1.6, 18, P.redLight, 24, 11.7, 8);
  addBox(g, 14, 4.0, 16.4, P.glass, 24, 6.8, 8);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.0, 10, 10), P.redLight);
  beacon.position.set(24, 14.2, 8);
  g.add(beacon);
  if (anims) anims.push((t) => { beacon.scale.setScalar(0.85 + Math.sin(t * 5) * 0.25); });
  addSculptedVehicle(g, P, 24, 1.4, -14, false, 0xf5b800, 1);
  [[-34, -22], [-34, 22], [4, -22], [4, 22]].forEach(([tx, tz]) => addTree(g, P, tx, 1.4, tz, 1.0, 0xf5b800, anims));
  addLamp(g, P, -28, 1.4, -16, 1);
  return g;
}

export function buildParqueAstete(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-4 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 120, 88);
  addBox(g, 104, 1.4, 74, P.grass, 0, 0.7, 0);
  addBox(g, 56, 0.8, 36, P.steelLight, -10, 1.8, 0);
  addBox(g, 50, 0.2, 30, P.pitch, -10, 2.3, 0);
  [-33, 13].forEach((gx) => {
    addBox(g, 1.6, 4.2, 8.5, P.white, gx, 4.4, 0);
  });
  addBox(g, 14, 7.5, 12, P.navy, 32, 5.2, 12);
  addBox(g, 16, 1.4, 14, P.cyan, 32, 9.6, 12);
  [[-38, -24], [38, -24], [-38, 24], [38, 24]].forEach(([tx, tz]) => addTree(g, P, tx, 1.4, tz, 0.95, 0x22c55e, anims));
  addLamp(g, P, -10, 1.4, -22, 1);
  addLamp(g, P, -10, 1.4, 22, -1);
  addPerson(g, P, -18, 2.4, 4, 0xf5b800);
  addPerson(g, P, -2, 2.4, -4, 0xef4444);
  return g;
}

export function buildParqueJuanPablo(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (7 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 124, 88);
  addBox(g, 108, 1.4, 72, P.grass, 0, 0.7, 0);
  addBox(g, 88, 0.6, 12, P.concrete, 0, 1.6, 0);
  addCyl(g, 11, 12, 0.9, P.concrete, -26, 1.9, 0, 16);
  addCyl(g, 1.0, 1.2, 12, P.gold, -26, 8.2, 0, 8);
  addBox(g, 6.5, 1.0, 1.0, P.gold, -26, 11.4, 0);
  addCyl(g, 10, 11, 0.9, P.concrete, 26, 1.9, 0, 16);
  addCyl(g, 7.5, 8.0, 1.2, P.cyan, 26, 8.6, 0, 12);
  [[21, -5], [31, -5], [21, 5], [31, 5]].forEach(([px, pz]) => addCyl(g, 0.45, 0.55, 6.2, P.navy, px, 5.2, pz, 8));
  [[-40, -22], [0, -22], [40, -22], [-40, 22], [0, 22], [40, 22]].forEach(([tx, tz]) => addTree(g, P, tx, 1.4, tz, 1.0, 0xf5b800, anims));
  addLamp(g, P, 0, 1.6, 8, -1);
  return g;
}

export function buildSerenazgo(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (10 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 98, 76);
  addBox(g, 80, 1.6, 58, P.concreteDark, 0, 0.8, 0);
  addBox(g, 38, 13.0, 26, P.navy, -10, 8.1, 6);
  addBox(g, 40, 1.8, 28, P.redLight, -10, 15.5, 6);
  addBox(g, 30, 5.5, 26.4, P.glass, -10, 9.0, 6);
  addBox(g, 12, 24.0, 12, P.navy, 18, 13.6, 10);
  addCyl(g, 0.5, 0.6, 8.0, P.gold, 18, 29.0, 10, 8);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 12), P.redLight);
  beacon.position.set(18, 33.4, 10);
  g.add(beacon);
  if (anims) anims.push((t) => { beacon.scale.setScalar(0.85 + Math.sin(t * 5) * 0.25); });
  addSculptedVehicle(g, P, -18, 1.6, -16, false, 0xf5b800, 1);
  addSculptedVehicle(g, P, 4, 1.6, -16, false, 0xf8fafc, 1);
  addSculptedVehicle(g, P, 24, 1.6, -16, false, 0x0d5e8c, -1);
  addLamp(g, P, -30, 1.6, -20, 1);
  addLamp(g, P, 30, 1.6, -20, 1);
  return g;
}
