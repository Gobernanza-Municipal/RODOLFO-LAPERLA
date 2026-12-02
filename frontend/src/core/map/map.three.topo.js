import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MercatorCoordinate } from 'maplibre-gl';
import { LA_PERLA_CENTER, LA_PERLA_DISTRICT_BOUNDARY } from '@rodolfo-laperla/shared';
import { pointInPolygon, extractMeshSurface, buildMergedGeometry, buildInstancedTrees } from './map.three.topo.geom.js';
import { extractRoadsFromGltf } from './map.three.roads.js';
import { buildRoadNetworkGeometries } from './map.three.roads.geom.js';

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
      gltf.scene.getObjectByName('TPX_Buildings')?.traverse((obj) => {
        if (!obj.isMesh) return;
        const b = extractMeshSurface(obj, tile, mLat, mLng, LA_PERLA_DISTRICT_BOUNDARY, { zScale: 1.35, yBase: 0.25 });
        if (b) buildings.push(b);
      });
      gltf.scene.getObjectByName('TPX_GreenAreas')?.traverse((obj) => {
        if (!obj.isMesh) return;
        const g = extractMeshSurface(obj, tile, mLat, mLng, LA_PERLA_DISTRICT_BOUNDARY, { zScale: 0.25, yBase: 0.36 });
        if (g) greens.push(g);
      });
      const roads = extractRoadsFromGltf(gltf, tile, LA_PERLA_CENTER[0], LA_PERLA_CENTER[1]);
      resolve({ buildings, greens, trees: extractTrees(gltf, tile, mLat, mLng), roads });
    }, undefined, () => resolve({ buildings: [], greens: [], trees: [], roads: [] }));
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
    building: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.74, metalness: 0.06, side: THREE.DoubleSide }),
    green: new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide }),
    asphalt: new THREE.MeshStandardMaterial({ color: 0x263142, roughness: 0.88, metalness: 0.06, side: THREE.DoubleSide }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xd4dce6, roughness: 0.80, metalness: 0.04, side: THREE.DoubleSide }),
    yellowLine: new THREE.MeshBasicMaterial({ color: 0xf5b800, side: THREE.DoubleSide }),
    whiteLine: new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }),
    crown: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 })
  };
}

function disposeTileMeshes(tile) {
  tile.meshes.forEach((m) => { tile.group.remove(m); m.geometry?.dispose(); });
  tile.meshes = [];
  tile.mesh = null;
}

function addMeshIfGeo(tile, geo, mat) {
  if (!geo) return;
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  tile.group.add(m);
  tile.meshes.push(m);
}

export function createTopoExportManager(rotX, onUpdated, onRoadsLoaded) {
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
    const net = buildRoadNetworkGeometries(t.data.roads, t, exclusions);
    addMeshIfGeo(t, net.asphalt, mats.asphalt);
    addMeshIfGeo(t, net.yellow, mats.yellowLine);
    addMeshIfGeo(t, net.white, mats.whiteLine);
    addMeshIfGeo(t, net.sidewalk, mats.sidewalk);
    addMeshIfGeo(t, buildMergedGeometry(t.data.greens, exclusions), mats.green);
    addMeshIfGeo(t, buildMergedGeometry(t.data.buildings, exclusions, true), mats.building);
    buildInstancedTrees(t.data.trees, exclusions, mats).forEach((m) => { t.group.add(m); t.meshes.push(m); });
    t.mesh = t.meshes[0] || null;
  };

  tiles.forEach((t) => loadTileData(t).then((data) => { t.data = data; rebuildTile(t); onRoadsLoaded?.(t.id, data.roads); onUpdated?.(); }));
  return {
    entries: tiles,
    setObras(obras) { exclusions = buildExclusions(obras); tiles.forEach(rebuildTile); onUpdated?.(); }
  };
}
