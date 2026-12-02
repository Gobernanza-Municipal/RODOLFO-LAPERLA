import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { LA_PERLA_CENTER } from '@rodolfo-laperla/shared';
import { buildCostaneraRoad, lngLatToLocalXZ, sampleRoadPose } from './map.three.roads.js';
import { createTrafficSystem } from './map.three.traffic.js';
import { createAmbientSystem } from './map.three.ambient.js';

const MAX_WALKERS = 34;
const SHIRT_COLORS = [0xf5b800, 0x38bdf8, 0xef4444, 0x22c55e, 0xa855f7, 0xf8fafc, 0xf97316];

function createWalkerMeshes(parent) {
  const body = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.5, 1.55, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 }), MAX_WALKERS);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.44, 7, 7), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 }), MAX_WALKERS);
  body.count = 0; head.count = 0;
  body.frustumCulled = false; head.frustumCulled = false;
  parent.add(body, head);
  return { body, head };
}

function buildWalkers(roads) {
  const walkers = [];
  const candidates = roads.filter((r) => r.isCoastal || r.kind === 'major').slice(0, 14);
  candidates.forEach((road, rIdx) => {
    const count = road.isCoastal ? 10 : 2;
    for (let k = 0; k < count && walkers.length < MAX_WALKERS; k += 1) {
      walkers.push({
        road,
        speed: 1.55 + ((rIdx + k) % 4) * 0.32,
        phase: ((k + 0.17 * rIdx) / count) * road.length,
        reverse: k % 2 === 1,
        sideOffset: (road.asphaltHalfW || 3.6) + 0.85,
        color: SHIRT_COLORS[(rIdx * 3 + k) % SHIRT_COLORS.length]
      });
    }
  });
  return walkers;
}

function updateWalkers(st, t, dummy) {
  const { walkerMeshes, walkers } = st;
  for (let i = 0; i < walkers.length; i += 1) {
    const w = walkers[i];
    const p = sampleRoadPose(w.road, w.phase + t * w.speed, w.sideOffset, w.reverse);
    const bob = Math.abs(Math.sin(t * 6.5 + i)) * 0.22;
    const s = p.scale;
    dummy.position.set(p.x, 0.34 + (0.85 + bob) * s, p.z);
    dummy.rotation.set(0, p.yaw, 0);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    walkerMeshes.body.setMatrixAt(i, dummy.matrix);
    dummy.position.set(p.x, 0.34 + (1.92 + bob) * s, p.z);
    dummy.updateMatrix();
    walkerMeshes.head.setMatrixAt(i, dummy.matrix);
  }
  walkerMeshes.body.instanceMatrix.needsUpdate = true;
  walkerMeshes.head.instanceMatrix.needsUpdate = true;
}

function selectDrivableRoads(costanera, tileRoadMap) {
  const all = [];
  tileRoadMap.forEach((list) => {
    list.forEach((r) => {
      if (r.asphaltHalfW > 0 && r.length >= 85) all.push(r);
    });
  });
  all.sort((a, b) => ((b.kind === 'major') - (a.kind === 'major')) || (b.length - a.length));
  return costanera ? [costanera, ...all.slice(0, 32)] : all.slice(0, 32);
}

function buildCostaneraRibbon(parent, costanera) {
  if (!costanera || costanera.pts.length < 2) return;
  const pts = costanera.pts;
  const pushStrip = (arr, o0, o1, y) => {
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = pts[i], b = pts[i + 1], len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const nx = -(b.z - a.z) / len, nz = (b.x - a.x) / len;
      const x0 = a.x + nx * o0, z0 = a.z + nz * o0, x1 = a.x + nx * o1, z1 = a.z + nz * o1;
      const x2 = b.x + nx * o1, z2 = b.z + nz * o1, x3 = b.x + nx * o0, z3 = b.z + nz * o0;
      arr.push(x0, y, z0, x1, y, z1, x2, y, z2, x0, y, z0, x2, y, z2, x3, y, z3);
    }
  };
  const make = (coords, color) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.84, side: THREE.DoubleSide }));
    mesh.frustumCulled = false;
    parent.add(mesh);
  };
  const road = [], walk = [], line = [];
  pushStrip(road, -4.6, 4.6, 0.17);
  pushStrip(walk, 4.6, 7.2, 0.31);
  pushStrip(walk, -7.0, -4.6, 0.31);
  pushStrip(line, -0.22, 0.22, 0.22);
  make(road, 0x263142);
  make(walk, 0xdbe4ee);
  make(line, 0xf5b800);
}

function mapObraExclusions(obras, ref) {
  return obras.map((o) => {
    const [lat, lng] = Array.isArray(o.coords) ? o.coords : [o.lat, o.lng];
    if (typeof lat !== 'number' || typeof lng !== 'number') return null;
    const p = lngLatToLocalXZ(lat, lng, ref);
    const r = Number(o.id) === 14 ? 62 : 44;
    return { x: p.x, z: p.z, r2: r * r };
  }).filter(Boolean);
}

export function createDistrictLifeSystem(rotX, palette) {
  const [cLat, cLng] = LA_PERLA_CENTER;
  const m = MercatorCoordinate.fromLngLat([cLng, cLat], 0);
  const s = m.meterInMercatorCoordinateUnits();
  const ref = { mx: m.x, my: m.y, s };
  const modelMatrix = new THREE.Matrix4().makeTranslation(m.x, m.y, m.z).scale(new THREE.Vector3(s, -s, s)).multiply(rotX);
  const group = new THREE.Group();
  group.visible = false;
  const costanera = buildCostaneraRoad(cLat, cLng);
  buildCostaneraRibbon(group, costanera);
  const traffic = createTrafficSystem(group, palette);
  const ambient = createAmbientSystem(group, palette);
  const walkerMeshes = createWalkerMeshes(group);
  const tileRoadMap = new Map(), dummy = new THREE.Object3D(), color = new THREE.Color();
  const st = { walkerMeshes, walkers: [] };
  const rebuild = () => {
    const active = selectDrivableRoads(costanera, tileRoadMap);
    traffic.setRoads(active);
    st.walkers = buildWalkers(active);
    walkerMeshes.body.count = st.walkers.length;
    walkerMeshes.head.count = st.walkers.length;
    st.walkers.forEach((w, i) => { color.setHex(w.color); walkerMeshes.body.setColorAt(i, color); });
    if (walkerMeshes.body.instanceColor) walkerMeshes.body.instanceColor.needsUpdate = true;
  };
  rebuild();
  return {
    group, modelMatrix,
    addTileRoads(tileId, roads = []) { tileRoadMap.set(tileId, roads); rebuild(); },
    setObras(obras = []) { traffic.setExclusions(mapObraExclusions(obras, ref)); },
    update(t) { traffic.update(t); ambient.update(t); updateWalkers(st, t, dummy); }
  };
}

