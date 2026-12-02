import * as THREE from 'three';

function pushQuad(arr, ax, az, bx, bz, nx, nz, off0, off1, y, pad = 0) {
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz) || 1;
  const ux = dx / len, uz = dz / len;
  const sx = ax - ux * pad, sz = az - uz * pad;
  const ex = bx + ux * pad, ez = bz + uz * pad;
  const x0 = sx + nx * off0, z0 = sz + nz * off0;
  const x1 = sx + nx * off1, z1 = sz + nz * off1;
  const x2 = ex + nx * off1, z2 = ez + nz * off1;
  const x3 = ex + nx * off0, z3 = ez + nz * off0;
  arr.push(x0, y, z0, x1, y, z1, x2, y, z2, x0, y, z0, x2, y, z2, x3, y, z3);
}

function pushDashedCenter(arr, ax, az, bx, bz, nx, nz, y) {
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz);
  if (len < 6) return;
  const ux = dx / len, uz = dz / len;
  for (let d = 2.0; d + 3.6 < len - 1.5; d += 9.5) {
    const x0 = ax + ux * d, z0 = az + uz * d;
    const x1 = ax + ux * (d + 4.2), z1 = az + uz * (d + 4.2);
    pushQuad(arr, x0, z0, x1, z1, nx, nz, -0.15, 0.15, y, 0);
  }
}

function segmentNearObra(mx, mz, tile, exclusions) {
  if (!exclusions.length) return false;
  const mLat = 1 / 111320;
  const mLng = 1 / (111320 * Math.cos((tile.originLat * Math.PI) / 180));
  const lat = tile.originLat - mz * mLat;
  const lng = tile.originLng + mx * mLng;
  for (let i = 0; i < exclusions.length; i += 1) {
    const ex = exclusions[i];
    const dy = (lat - ex.lat) * 111320;
    const dx = (lng - ex.lng) * ex.mLng;
    const r = ex.radius * 0.72;
    if (dx * dx + dy * dy < r * r) return true;
  }
  return false;
}

function appendRoadSegments(road, tile, exclusions, buckets) {
  const pts = road.tilePts;
  if (!pts || pts.length < 2) return;
  const w = road.asphaltHalfW;
  const sw = road.sidewalkW;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i], b = pts[i + 1];
    const segLen = Math.hypot(b.x - a.x, b.z - a.z);
    if (segLen < 0.8) continue;
    if (segmentNearObra((a.x + b.x) * 0.5, (a.z + b.z) * 0.5, tile, exclusions)) continue;
    const nx = -(b.z - a.z) / segLen;
    const nz = (b.x - a.x) / segLen;
    if (w > 0) {
      const pad = Math.min(w * 0.55, 2.2);
      pushQuad(buckets.asphalt, a.x, a.z, b.x, b.z, nx, nz, -w, w, 0.16, pad);
      pushQuad(buckets.sidewalk, a.x, a.z, b.x, b.z, nx, nz, w, w + sw, 0.30, 0.45);
      pushQuad(buckets.sidewalk, a.x, a.z, b.x, b.z, nx, nz, -(w + sw), -w, 0.30, 0.45);
      if (road.kind === 'major') {
        pushQuad(buckets.yellow, a.x, a.z, b.x, b.z, nx, nz, -0.34, -0.12, 0.21, 0);
        pushQuad(buckets.yellow, a.x, a.z, b.x, b.z, nx, nz, 0.12, 0.34, 0.21, 0);
      } else {
        pushDashedCenter(buckets.white, a.x, a.z, b.x, b.z, nx, nz, 0.21);
      }
    } else if (sw > 0) {
      pushQuad(buckets.sidewalk, a.x, a.z, b.x, b.z, nx, nz, -sw, sw, 0.28, 0.4);
    }
  }
}

function toFlatGeometry(coords) {
  if (!coords.length) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  geo.computeVertexNormals();
  return geo;
}

export function buildRoadNetworkGeometries(roads = [], tile, exclusions = []) {
  const buckets = { asphalt: [], sidewalk: [], yellow: [], white: [] };
  for (let i = 0; i < roads.length; i += 1) {
    appendRoadSegments(roads[i], tile, exclusions, buckets);
  }
  return {
    asphalt: toFlatGeometry(buckets.asphalt),
    sidewalk: toFlatGeometry(buckets.sidewalk),
    yellow: toFlatGeometry(buckets.yellow),
    white: toFlatGeometry(buckets.white)
  };
}
