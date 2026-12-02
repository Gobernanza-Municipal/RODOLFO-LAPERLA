import { MercatorCoordinate } from 'maplibre-gl';
import { COSTANERA_LA_PERLA_ROUTE, LA_PERLA_DISTRICT_BOUNDARY } from '@rodolfo-laperla/shared';
import { pointInPolygon } from './map.three.topo.geom.js';

function getMercatorRef(centerLat, centerLng) {
  const m = MercatorCoordinate.fromLngLat([centerLng, centerLat], 0);
  return { mx: m.x, my: m.y, s: m.meterInMercatorCoordinateUnits() };
}

export function lngLatToLocalXZ(lat, lng, ref) {
  const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
  return { x: (m.x - ref.mx) / ref.s, z: (m.y - ref.my) / ref.s };
}

function measureHalfWidth(pos, outPos) {
  if (!outPos || pos.count < 2) return 1.5;
  let maxD = 0;
  const lim = Math.min(pos.count - 1, 6);
  for (let k = 0; k < lim; k += 1) {
    const x0 = pos.getX(k), y0 = pos.getY(k);
    const dx = pos.getX(k + 1) - x0, dy = pos.getY(k + 1) - y0;
    const dl = Math.hypot(dx, dy);
    if (dl < 1.5) continue;
    for (let j = 0; j < outPos.count; j += 1) {
      const vx = outPos.getX(j) - x0, vy = outPos.getY(j) - y0;
      const t = (vx * dx + vy * dy) / (dl * dl);
      if (t >= 0.1 && t <= 0.9) {
        const d = Math.abs(vx * -dy + vy * dx) / dl;
        if (d > maxD && d < 8) maxD = d;
      }
    }
  }
  return maxD;
}

function classifyRoad(rawHalfW) {
  if (rawHalfW >= 2.8) return { kind: 'major', asphaltHalfW: 4.1, sidewalkW: 1.7, laneOffset: 1.85 };
  if (rawHalfW >= 1.65) return { kind: 'secondary', asphaltHalfW: 2.9, sidewalkW: 1.35, laneOffset: 1.25 };
  if (rawHalfW >= 1.25) return { kind: 'residential', asphaltHalfW: 2.3, sidewalkW: 1.1, laneOffset: 1.0 };
  return { kind: 'footway', asphaltHalfW: 0, sidewalkW: 1.25, laneOffset: 0 };
}

function buildPolyline(pts, meta) {
  const clean = [pts[0]];
  const cum = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    const prev = clean[clean.length - 1];
    const d = Math.hypot(pts[i].x - prev.x, pts[i].z - prev.z);
    if (d < 0.8) continue;
    total += d;
    clean.push(pts[i]);
    cum.push(total);
  }
  if (clean.length < 2 || total < 12) return null;
  return { ...meta, pts: clean, cum, length: total };
}

function extractTilePolyline(roadObj, outObj, tile, mLat, mLng, ref) {
  const pos = roadObj.geometry?.getAttribute?.('position');
  if (!pos || pos.count < 2) return null;
  const mid = Math.floor(pos.count / 2);
  const midLat = tile.originLat + pos.getY(mid) * mLat;
  const midLng = tile.originLng + pos.getX(mid) * mLng;
  if (!pointInPolygon(midLat, midLng, LA_PERLA_DISTRICT_BOUNDARY)) return null;
  const outPos = outObj?.geometry?.getAttribute?.('position') || null;
  const spec = classifyRoad(measureHalfWidth(pos, outPos));
  const localPts = [], tilePts = [];
  for (let i = 0; i < pos.count; i += 1) {
    const gx = pos.getX(i), gy = pos.getY(i);
    tilePts.push({ x: gx, z: -gy });
    localPts.push(lngLatToLocalXZ(tile.originLat + gy * mLat, tile.originLng + gx * mLng, ref));
  }
  const road = buildPolyline(localPts, { ...spec, lat: midLat, lng: midLng, radius: 18, tilePts });
  return road;
}

export function extractRoadsFromGltf(gltf, tile, centerLat, centerLng) {
  const rRoot = gltf.scene.getObjectByName('TPX_Roads');
  const oRoot = gltf.scene.getObjectByName('TPX_RoadsOutlines');
  if (!rRoot) return [];
  const mLat = 1 / 111320;
  const mLng = 1 / (111320 * Math.cos((tile.originLat * Math.PI) / 180));
  const ref = getMercatorRef(centerLat, centerLng);
  const roads = [];
  const count = rRoot.children.length;
  for (let i = 0; i < count; i += 1) {
    const road = extractTilePolyline(rRoot.children[i], oRoot?.children[i], tile, mLat, mLng, ref);
    if (road) roads.push(road);
  }
  return roads;
}

export function buildCostaneraRoad(centerLat, centerLng) {
  const ref = getMercatorRef(centerLat, centerLng);
  const pts = COSTANERA_LA_PERLA_ROUTE.map(([lat, lng]) => lngLatToLocalXZ(lat, lng, ref));
  return buildPolyline(pts, {
    kind: 'major', asphaltHalfW: 4.6, sidewalkW: 2.0, laneOffset: 2.1, isCoastal: true,
    lat: COSTANERA_LA_PERLA_ROUTE[3][0], lng: COSTANERA_LA_PERLA_ROUTE[3][1], radius: 20
  });
}

function findSegmentIndex(cum, target) {
  let lo = 0, hi = cum.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cum[mid] <= target) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export function sampleRoadPose(road, rawDist, customOffset = null, reverse = false) {
  const len = road.length;
  const wrapped = ((rawDist % len) + len) % len;
  const dist = reverse ? len - wrapped : wrapped;
  const idx = findSegmentIndex(road.cum, dist);
  const a = road.pts[idx], b = road.pts[idx + 1];
  const segLen = Math.max(0.001, road.cum[idx + 1] - road.cum[idx]);
  const f = (dist - road.cum[idx]) / segLen;
  const x0 = a.x + (b.x - a.x) * f, z0 = a.z + (b.z - a.z) * f;
  const sgn = reverse ? -1 : 1;
  const fx = ((b.x - a.x) / segLen) * sgn, fz = ((b.z - a.z) / segLen) * sgn;
  const lane = customOffset != null ? customOffset : (road.laneOffset || 1.6);
  const x = x0 + -fz * lane, z = z0 + fx * lane;
  const edge = Math.min(dist, len - dist);
  const scale = edge < 12 ? Math.max(0.01, edge / 12) : 1;
  return { x, z, yaw: Math.atan2(fx, fz), scale, fx, fz };
}
