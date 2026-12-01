import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MercatorCoordinate } from 'maplibre-gl';
import { LA_PERLA_DISTRICT_BOUNDARY } from '@rodolfo-laperla/shared';
import { pointInPolygon, extractMeshSurface, buildMergedGeometry, buildInstancedTrees } from './map.three.topo.geom.js';

const TOPO_TILES = [
  { id: 'topo-west', url: '/models/la-perla-topo-west.glb', originLat: -12.0740, originLng: -77.1275 },
  { id: 'topo-east', url: '/models/la-perla-topo-east.glb', originLat: -12.0738, originLng: -77.1183 }
];

const tileCache = new Map();

function getObraClearance(o) {
  const kind = String(o.tipo3d || '').toLowerCase();
  const id = Number(o.id);
  if (kind === 'estadio' || id === 14) return 96;
  if (kind === 'mirador' || kind === 'vial' || id === 1 || id === 8 || id === 13 || id === 15 || id === 18) return 84;
  return 74;
}

function extractTrees(gltf, tile, mLat, mLng) {
  const root = gltf.scene.getObjectByName('TPX_Trees');
  if (!root) return [];
  const trees = [];
  root.children.forEach((child) => {
    const gx = child.position.x, gy = child.position.y;
    const lat = tile.originLat + gy * mLat;
    const lng = tile.originLng + gx * mLng;
    if (pointInPolygon(lat, lng, LA_PERLA_DISTRICT_BOUNDARY)) trees.push({ lat, lng, gx, gy, radius: 4 });
  });
  return trees;
}

function loadTileData(tile) {
  if (tileCache.has(tile.id)) return tileCache.get(tile.id);
  const promise = new Promise((resolve) => {
    const loader = new GLTFLoader();
    const mLat = 1 / 111320;
    const mLng = 1 / (111320 * Math.cos((tile.originLat * Math.PI) / 180));
    loader.load(tile.url, (gltf) => {
      const buildings = [], greens = [];
      const bRoot = gltf.scene.getObjectByName('TPX_Buildings');
      const gRoot = gltf.scene.getObjectByName('TPX_GreenAreas');
      bRoot?.traverse((obj) => {
        if (!obj.isMesh) return;
        const b = extractMeshSurface(obj, tile, mLat, mLng, LA_PERLA_DISTRICT_BOUNDARY, { zScale: 1.35, yBase: 0 });
        if (b) buildings.push(b);
      });
      gRoot?.traverse((obj) => {
        if (!obj.isMesh) return;
        const g = extractMeshSurface(obj, tile, mLat, mLng, LA_PERLA_DISTRICT_BOUNDARY, { zScale: 0.25, yBase: 0.45 });
        if (g) greens.push(g);
      });
      resolve({ buildings, greens, trees: extractTrees(gltf, tile, mLat, mLng) });
    }, undefined, () => resolve({ buildings: [], greens: [], trees: [] }));
  });
  tileCache.set(tile.id, promise);
  return promise;
}

function buildExclusions(obras = []) {
  return obras.map((o) => {
    const [lat, lng] = Array.isArray(o.coords) ? o.coords : [o.lat, o.lng];
    return typeof lat === 'number' && typeof lng === 'number'
      ? { lat, lng, radius: getObraClearance(o), mLng: 111320 * Math.cos((lat * Math.PI) / 180) }
      : null;
  }).filter(Boolean);
}

function createMaterials() {
  return {
    building: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72, metalness: 0.08, side: THREE.DoubleSide }),
    green: new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }),
    crown: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 })
  };
}

function disposeTileMeshes(tile) {
  tile.meshes.forEach((m) => { tile.group.remove(m); m.geometry?.dispose(); });
  tile.meshes = [];
  tile.mesh = null;
}

export function createTopoExportManager(rotX, onUpdated) {
  const mats = createMaterials();
  const tiles = TOPO_TILES.map((t) => {
    const m = MercatorCoordinate.fromLngLat([t.originLng, t.originLat], 0);
    const s = m.meterInMercatorCoordinateUnits();
    const modelMatrix = new THREE.Matrix4().makeTranslation(m.x, m.y, m.z).scale(new THREE.Vector3(s, -s, s)).multiply(rotX);
    const group = new THREE.Group();
    group.visible = false;
    return { ...t, group, modelMatrix, mesh: null, meshes: [], data: null };
  });
  let exclusions = [];

  const rebuildTile = (t) => {
    if (!t.data) return;
    disposeTileMeshes(t);
    const bGeo = buildMergedGeometry(t.data.buildings, exclusions);
    if (bGeo) { const m = new THREE.Mesh(bGeo, mats.building); m.frustumCulled = false; t.group.add(m); t.meshes.push(m); }
    const gGeo = buildMergedGeometry(t.data.greens, exclusions);
    if (gGeo) { const m = new THREE.Mesh(gGeo, mats.green); m.frustumCulled = false; t.group.add(m); t.meshes.push(m); }
    buildInstancedTrees(t.data.trees, exclusions, mats).forEach((m) => { t.group.add(m); t.meshes.push(m); });
    t.mesh = t.meshes[0] || null;
  };

  tiles.forEach((t) => loadTileData(t).then((data) => { t.data = data; rebuildTile(t); onUpdated?.(); }));
  return {
    entries: tiles,
    setObras(obras) { exclusions = buildExclusions(obras); tiles.forEach(rebuildTile); onUpdated?.(); }
  };
}
