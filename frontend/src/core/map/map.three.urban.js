import * as THREE from 'three';
import { addBox, addCyl, addTree, addLamp, addPerson, addAO } from './map.three.parts.js';
import { addSculptedVehicle, addDetailedHouse, addPalmTree } from './map.three.details.js';

export function buildEstadio(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 152, 114);
  addBox(g, 138, 3.0, 102, P.concreteDark, 0, 1.5, 0);
  addBox(g, 114, 0.35, 76, P.track, 0, 3.18, 0);
  addBox(g, 96, 0.45, 62, P.pitch, 0, 3.45, 0);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), P.white);
  ball.position.set(0, 4.4, 0);
  g.add(ball);
  const p1 = addPerson(g, P, -14, 3.68, 4, 0xf5b800);
  const p2 = addPerson(g, P, 14, 3.68, -4, 0x14b8c4);
  if (anims) {
    anims.push((t) => {
      ball.position.x = Math.sin(t * 2.2) * 12;
      ball.position.z = Math.cos(t * 1.4) * 5;
      p1.position.x = -14 + Math.sin(t * 1.8) * 5;
      p2.position.x = 14 - Math.sin(t * 1.8) * 5;
    });
  }
  for (let t = 0; t < 5; t += 1) {
    addBox(g, 96, 2.6 + t * 2.4, 2.8, t % 2 ? P.concrete : P.concreteDark, 0, 3.0 + (2.6 + t * 2.4) / 2, 34.5 + t * 2.8);
    addBox(g, 92, 0.7, 1.25, t % 2 ? P.gold : P.navy, 0, 5.9 + t * 2.4, 34.5 + t * 2.8);
    addBox(g, 96, 2.2 + t * 2.0, 2.8, P.concrete, 0, 3.0 + (2.2 + t * 2.0) / 2, -36 - t * 2.8);
  }
  addBox(g, 100, 1.2, 19, P.navy, 0, 22.0, 41.8, 0.14);
  addBox(g, 1.8, 8.2, 20, P.asphalt, 61, 19.5, 0);
  addBox(g, 0.45, 6.6, 18.2, P.scoreboard, 60.0, 19.5, 0);
  [[-58, 37], [58, 37], [-58, -37], [58, -37]].forEach(([tx, tz]) => {
    addCyl(g, 0.35, 0.5, 34, P.steel, tx, 20.0, tz, 8);
    addBox(g, 2.8, 4.6, 8.6, P.led, tx, 37.4, tz, tz > 0 ? 0.35 : -0.35);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(16.5, 37, 16, 1, true), P.beamMat);
    cone.position.set(tx * 0.72, 19.2, tz * 0.65);
    cone.rotation.z = tx > 0 ? -0.36 : 0.36;
    cone.rotation.x = tz > 0 ? 0.32 : -0.32;
    g.add(cone);
  });
  return g;
}

export function buildVial(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (12 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 134, 88);
  addBox(g, 114, 1.8, 18.4, P.asphalt, 0, 0.9, 0);
  addBox(g, 114, 2.8, 5.2, P.concrete, 0, 1.4, 11.8);
  addBox(g, 114, 2.8, 5.2, P.concrete, 0, 1.4, -11.8);
  addBox(g, 114, 3.2, 7.2, P.grass, 0, 1.6, 18.0);
  addBox(g, 114, 3.2, 7.2, P.grass, 0, 1.6, -18.0);
  for (let x = -40; x <= 40; x += 14) addBox(g, 7.2, 0.14, 0.7, P.white, x, 1.86, 0);
  [-36, 0, 36].forEach((x) => {
    addPalmTree(g, P, x, 3.2, 18.2, 1.0, anims);
    addLamp(g, P, x - 11, 2.8, 11.4, 1);
  });
  [[-32, 30, 20, 14, 14, 0xd97706, true], [0, 30, 24, 17, 14, 0xf59e0b, false], [32, 30, 22, 15, 14, 0xe2e8f0, false]].forEach(([hx, hz, hw, hh, hd, col, brk]) =>
    addDetailedHouse(g, P, hx, 0, hz, hw, hh, hd, col, brk)
  );
  const c1 = addSculptedVehicle(g, P, -24, 1.8, 4.2, false, 0xf5b800, 1);
  const c2 = addSculptedVehicle(g, P, 18, 1.8, -4.2, true, 0x0d5e8c, -1);
  if (anims) {
    anims.push((t) => {
      c1.position.x = ((t * 9 + 20) % 90) - 45;
      c2.position.x = 45 - ((t * 7 + 40) % 90);
    });
  }
  return g;
}

export function buildCultura(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-10 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 110, 80);
  addBox(g, 92, 1.4, 64, P.concrete, 0, 0.7, 0);
  addBox(g, 42, 7.5, 16, P.navy, 0, 5.1, 18);
  addBox(g, 44, 1.6, 18, P.gold, 0, 9.6, 18);
  addBox(g, 32, 6.2, 1.6, P.cyan, 0, 13.5, 22);
  [-28, -14, 0, 14, 28].forEach((sx, idx) => {
    addBox(g, 10, 3.6, 9, P.white, sx, 3.2, -6);
    addBox(g, 11, 1.4, 10, [P.gold, P.redLight, P.grass, P.cyan, P.steelLight][idx % 5], sx, 5.7, -6);
  });
  [[-36, 18], [36, 18], [-36, -20], [36, -20]].forEach(([tx, tz]) => addTree(g, P, tx, 1.4, tz, 0.95, 0xf5b800, anims));
  addLamp(g, P, -32, 1.4, -22, 1);
  addLamp(g, P, 32, 1.4, -22, 1);
  return g;
}
