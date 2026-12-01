import * as THREE from 'three';
import { addBox, addCyl, addTree, addLamp, addPerson, addAO } from './map.three.parts.js';
import { addSculptedVehicle, addPalmTree } from './map.three.details.js';
import { buildEstadio, buildVial, buildCultura } from './map.three.urban.js';
import {
  buildSerenazgo,
  buildVideovigilancia,
  buildUnidadVecinal,
  buildParqueHeroes,
  buildParqueGrau,
  buildParqueAstete,
  buildParqueJuanPablo
} from './map.three.obras.extra.js';

function getKind(o) {
  if (o.tipo3d) return o.tipo3d;
  const n = `${o.name || ''} ${o.label || ''} ${o.sector || ''}`.toLowerCase();
  if (n.includes('mirador') || n.includes('costanera')) return 'mirador';
  if (n.includes('veterinaria')) return 'veterinaria';
  if (n.includes('palacio') || n.includes('municipal')) return 'palacio';
  if (n.includes('estadio') || n.includes('campolo')) return 'estadio';
  if (n.includes('serenazgo') || n.includes('videovigilancia') || n.includes('caseta')) return 'serenazgo';
  if (n.includes('feria') || n.includes('sabor') || n.includes('cultura')) return 'cultura';
  if (n.includes('pista') || n.includes('vial') || n.includes('atahualpa')) return 'vial';
  return 'parque';
}
function buildMirador(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-14 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 128, 84);
  addBox(g, 114, 2.2, 62, P.concrete, 0, 1.1, 0);
  addBox(g, 122, 1.4, 24, P.water, 0, 0.7, -36);
  addBox(g, 52, 9.5, 28, P.navy, -16, 6.9, 4);
  addBox(g, 54, 1.6, 30, P.gold, -16, 12.4, 4);
  addBox(g, 42, 8.0, 22, P.glass, -16, 17.2, 4);
  addBox(g, 44, 1.4, 24, P.cyan, -16, 21.8, 4);
  addBox(g, 28, 5.5, 16, P.white, -16, 25.2, 4);
  addBox(g, 24, 3.6, 0.6, P.miradorSign, -16, 14.5, -11.2);
  addBox(g, 32, 2.0, 24, P.concreteDark, 28, 3.2, 4);
  addBox(g, 7, 3.2, 20, P.gold, 21, 5.4, 4, 0, 0, 0.25);
  addBox(g, 7, 2.8, 20, P.cyan, 35, 5.2, 4, 0, 0, -0.25);
  [-38, 0, 38].forEach((x) => {
    addLamp(g, P, x, 2.2, -18, 1);
    addPalmTree(g, P, x, 2.2, 22, 1.0, anims);
  });
  addPerson(g, P, -8, 2.2, -16, 0xf5b800);
  addPerson(g, P, 26, 4.3, 4, 0x14b8c4);
  return g;
}

function buildVeterinaria(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 96, 76);
  addBox(g, 80, 1.6, 56, P.concrete, 0, 0.8, 0);
  addBox(g, 46, 11.0, 30, P.white, 0, 7.1, 4);
  addBox(g, 48, 1.8, 32, P.cyan, 0, 13.4, 4);
  addBox(g, 36, 4.2, 30.4, P.glass, 0, 7.5, 4);
  addBox(g, 18, 5.5, 10, P.navy, 0, 4.3, -13);
  addBox(g, 20, 1.2, 11, P.gold, 0, 7.6, -13);
  addBox(g, 1.6, 5.2, 0.6, P.cyan, 0, 10.6, -18.2);
  addBox(g, 5.2, 1.6, 0.6, P.cyan, 0, 10.6, -18.2);
  addSculptedVehicle(g, P, 26, 1.6, -16, false, 0x14b8c4, 1);
  addLamp(g, P, -28, 1.6, -20, 1);
  addTree(g, P, -30, 1.6, 18, 0.95, 0x14b8c4, anims);
  addTree(g, P, 30, 1.6, 18, 0.95, 0xf5b800, anims);
  return g;
}

function buildPalacio(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (6 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 112, 84);
  addBox(g, 92, 1.8, 66, P.concrete, 0, 0.9, 0);
  addBox(g, 60, 16.5, 28, P.white, 0, 10.0, 10);
  addBox(g, 62, 2.2, 30, P.navy, 0, 19.3, 10);
  addBox(g, 48, 11.0, 28.4, P.glass, 0, 10.5, 10);
  addBox(g, 28, 11.5, 8, P.gold, 0, 7.5, -6);
  [-24, -12, 12, 24].forEach((x) => addCyl(g, 0.9, 1.0, 12.0, P.concrete, x, 7.8, -5, 10));
  addCyl(g, 6.2, 6.8, 2.2, P.navy, 0, 2.9, -20, 16);
  addCyl(g, 5.2, 5.2, 0.6, P.water, 0, 4.1, -20, 16);
  addCyl(g, 0.35, 0.45, 22.0, P.steel, 18, 12.8, -20, 8);
  addBox(g, 5.2, 3.2, 0.3, P.redLight, 20.6, 22.0, -20);
  [-32, 32].forEach((x) => {
    addTree(g, P, x, 1.8, -24, 1.0, 0xf5b800, anims);
    addLamp(g, P, x * 0.7, 1.8, -18, 1);
  });
  return g;
}

function buildParque(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-6 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 114, 86);
  addBox(g, 98, 1.4, 72, P.grass, 0, 0.7, 0);
  addBox(g, 82, 0.6, 9, P.concrete, 0, 1.6, 0);
  addBox(g, 9, 0.6, 60, P.concrete, 0, 1.6, 0);
  addCyl(g, 11.5, 12.5, 1.2, P.concrete, 0, 2.2, 0, 16);
  addCyl(g, 8.8, 9.2, 1.6, P.gold, 0, 9.8, 0, 12);
  [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([px, py]) => addCyl(g, 0.55, 0.65, 6.8, P.navy, px, 5.8, py, 8));
  [[-32, -22], [32, -22], [-32, 22], [32, 22], [0, -25], [0, 25]].forEach(([tx, tz]) => addTree(g, P, tx, 1.4, tz, 1.08, 0xf5b800, anims));
  [[-20, -10], [20, 10]].forEach(([lx, lz]) => addLamp(g, P, lx, 1.4, lz, 1));
  addPerson(g, P, -8, 1.9, 2, 0x38bdf8);
  addPerson(g, P, 10, 1.9, -4, 0xf5b800);
  return g;
}

function addStructureNameplate(g, o) {
  if (typeof document === 'undefined') return;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 220;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(4, 33, 60, 0.94)';
  ctx.strokeStyle = '#F5B800';
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(14, 14, 996, 192, 36);
  else ctx.rect(14, 14, 996, 192);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F5B800';
  ctx.font = '800 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`LA PERLA · ${String(o.sector || o.sectorCode || 'OBRA').toUpperCase()}`, 512, 72);
  ctx.fillStyle = '#FFFFFF';
  const title = String(o.name || o.label || '');
  ctx.font = title.length > 44 ? '800 33px sans-serif' : '800 38px sans-serif';
  ctx.fillText(title.length > 52 ? `${title.slice(0, 50)}…` : title, 512, 146);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.name = 'obra-nameplate'; sp.position.set(0, 39, 0); sp.scale.set(66, 14.2, 1); sp.renderOrder = 999;
  g.add(sp);
}

const OBRA_ID_BUILDERS = {
  1: buildMirador, 2: buildVeterinaria, 3: buildPalacio, 4: buildParque, 5: buildSerenazgo,
  6: buildCultura, 7: buildVideovigilancia, 8: buildUnidadVecinal, 9: buildParqueHeroes,
  10: buildParqueGrau, 11: buildParqueAstete, 12: buildParqueJuanPablo, 13: buildVial, 14: buildEstadio,
  15: buildVial, 16: buildCultura, 17: buildVeterinaria, 18: buildVial, 19: buildParque, 20: buildParqueJuanPablo
};

export function buildThreeObra(o, P, anims) {
  const byId = OBRA_ID_BUILDERS[Number(o.id)];
  const kind = getKind(o);
  const builder = byId || ({ mirador: buildMirador, veterinaria: buildVeterinaria, palacio: buildPalacio, municipalidad: buildPalacio, serenazgo: buildSerenazgo, cultura: buildCultura, feria: buildCultura, estadio: buildEstadio, vial: buildVial }[kind] || buildParque);
  const g = builder(o, P, anims);
  addStructureNameplate(g, o);
  return g;
}
