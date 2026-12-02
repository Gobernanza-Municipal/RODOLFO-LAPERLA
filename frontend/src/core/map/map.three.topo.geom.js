import * as THREE from 'three';

const HOUSE_PALETTE = [
  [0.95, 0.93, 0.88], [0.91, 0.87, 0.80], [0.96, 0.97, 0.99],
  [0.91, 0.82, 0.74], [0.85, 0.89, 0.93], [0.94, 0.90, 0.78],
  [0.88, 0.91, 0.87], [0.92, 0.85, 0.78]
];

export function pointInPolygon(lat, lng, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const yi = ring[i][0], xi = ring[i][1], yj = ring[j][0], xj = ring[j][1];
    if (((yi > lat) !== (yj > lat)) && (lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

export function isNearAnyObra(item, exclusions) {
  for (let i = 0; i < exclusions.length; i += 1) {
    const ex = exclusions[i];
    const dy = (item.lat - ex.lat) * 111320;
    const dx = (item.lng - ex.lng) * ex.mLng;
    const minDist = ex.radius + (item.radius || 0) * 0.65;
    if (dx * dx + dy * dy < minDist * minDist) return true;
  }
  return false;
}

export function extractMeshSurface(mesh, tile, mLat, mLng, boundary, { zScale = 1, yBase = 0 } = {}) {
  const pos = mesh.geometry?.getAttribute?.('position');
  if (!pos || pos.count < 3) return null;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  const lat = tile.originLat + ((minY + maxY) * 0.5) * mLat;
  const lng = tile.originLng + ((minX + maxX) * 0.5) * mLng;
  if (!pointInPolygon(lat, lng, boundary)) return null;
  const coords = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i += 1) {
    coords[i * 3] = pos.getX(i);
    coords[i * 3 + 1] = yBase + Math.max(0, pos.getZ(i) - minZ) * zScale;
    coords[i * 3 + 2] = -pos.getY(i);
  }
  const idx = mesh.geometry.getIndex()?.array || null;
  const radius = Math.hypot(maxX - minX, maxY - minY) * 0.5;
  const height = Math.max(1, (maxZ - minZ) * zScale);
  const seed = Math.abs(Math.round((minX + maxX) * 7 + (minY + maxY) * 13));
  return { lat, lng, radius, height, seed, coords, idx, vCount: pos.count };
}

function writeBuildingColors(colors, b, vOff) {
  const base = HOUSE_PALETTE[b.seed % HOUSE_PALETTE.length];
  for (let i = 0; i < b.vCount; i += 1) {
    const y = b.coords[i * 3 + 1];
    const ratio = Math.min(1, y / b.height);
    const shade = 0.78 + ratio * 0.24;
    const o = (vOff + i) * 3;
    colors[o] = Math.min(1, base[0] * shade);
    colors[o + 1] = Math.min(1, base[1] * shade);
    colors[o + 2] = Math.min(1, base[2] * shade);
  }
}

export function buildMergedGeometry(items, exclusions, colored = false) {
  const kept = items.filter((b) => !isNearAnyObra(b, exclusions));
  let totalVerts = 0, totalIndices = 0;
  for (let i = 0; i < kept.length; i += 1) {
    totalVerts += kept[i].vCount;
    totalIndices += kept[i].idx ? kept[i].idx.length : kept[i].vCount;
  }
  if (!totalVerts || !totalIndices) return null;
  const positions = new Float32Array(totalVerts * 3);
  const colors = colored ? new Float32Array(totalVerts * 3) : null;
  const indices = new Uint32Array(totalIndices);
  let vOff = 0, iOff = 0;
  for (let k = 0; k < kept.length; k += 1) {
    const b = kept[k];
    positions.set(b.coords, vOff * 3);
    if (colors) writeBuildingColors(colors, b, vOff);
    const len = b.idx ? b.idx.length : b.vCount;
    for (let j = 0; j < len; j += 3) {
      indices[iOff++] = (b.idx ? b.idx[j] : j) + vOff;
      indices[iOff++] = (b.idx ? b.idx[j + 1] : j + 1) + vOff;
      indices[iOff++] = (b.idx ? b.idx[j + 2] : j + 2) + vOff;
    }
    vOff += b.vCount;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  if (colors) geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  return geo;
}

export function buildInstancedTrees(trees, exclusions, mats) {
  const kept = trees.filter((tr) => !isNearAnyObra(tr, exclusions));
  if (!kept.length) return [];
  const trunkGeo = new THREE.CylinderGeometry(0.42, 0.65, 4.2, 6);
  const crownGeo = new THREE.DodecahedronGeometry(3.2, 1);
  const trunks = new THREE.InstancedMesh(trunkGeo, mats.trunk, kept.length);
  const crowns = new THREE.InstancedMesh(crownGeo, mats.crown, kept.length);
  const m = new THREE.Matrix4();
  for (let i = 0; i < kept.length; i += 1) {
    const { gx, gy } = kept[i];
    m.makeTranslation(gx, 2.2, -gy);
    trunks.setMatrixAt(i, m);
    m.makeTranslation(gx, 6.0, -gy);
    crowns.setMatrixAt(i, m);
  }
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  trunks.frustumCulled = false;
  crowns.frustumCulled = false;
  return [trunks, crowns];
}
