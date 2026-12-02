import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { createPalette } from './map.three.parts.js';
import { buildThreeObra } from './map.three.obras.js';
import { createSkyEnvironment } from './map.three.env.js';
import { createTopoExportManager } from './map.three.topo.js';
import { createDistrictLifeSystem } from './map.three.life.js';

function initThreeScene(map, gl) {
  const camera = new THREE.Camera();
  const scene = new THREE.Scene();
  const palette = createPalette();
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.45));
  const sun = new THREE.DirectionalLight(0xfff5db, 3.2);
  sun.position.set(130, 210, 110);
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0x93c5fd, 1.05);
  fill.position.set(-120, 110, -100);
  const rim = new THREE.DirectionalLight(0xfde68a, 0.78);
  rim.position.set(0, 95, -150);
  scene.add(fill, rim);
  const renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
  renderer.autoClear = false;
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  scene.environment = createSkyEnvironment(renderer);
  return { camera, scene, palette, renderer };
}

function buildObraEntry(o, palette, anims, namesVisible, rotX) {
  const coords = Array.isArray(o.coords) ? o.coords : [o.lat, o.lng];
  const [lat, lng] = coords;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
  const s = m.meterInMercatorCoordinateUnits();
  const group = buildThreeObra(o, palette, anims);
  const catchPlane = new THREE.Mesh(new THREE.PlaneGeometry(230, 190), new THREE.ShadowMaterial({ opacity: 0.44 }));
  catchPlane.rotation.x = -Math.PI / 2;
  catchPlane.position.y = 0.06;
  catchPlane.receiveShadow = true;
  group.add(catchPlane);
  group.traverse((obj) => {
    if (obj.isMesh) obj.frustumCulled = false;
    if (obj.name === 'obra-nameplate') obj.visible = namesVisible;
  });
  group.visible = false;
  const modelMatrix = new THREE.Matrix4().makeTranslation(m.x, m.y, m.z).scale(new THREE.Vector3(s, -s, s)).multiply(rotX);
  return { group, modelMatrix, lng, lat };
}

function renderGroupEntry(st, mapMat, entry) {
  entry.group.visible = true;
  st.camera.projectionMatrix.copy(mapMat).multiply(entry.modelMatrix);
  st.camera.matrixWorldInverse.identity();
  st.renderer.resetState();
  st.renderer.render(st.scene, st.camera);
  entry.group.visible = false;
}

function renderThreeFrame(st, gl, options) {
  const rawMatrix = options?.defaultProjectionData?.mainMatrix ?? options?.modelViewProjectionMatrix ?? options;
  if (!st.renderer || !st.scene || !st.camera || !rawMatrix) return;
  const t = (performance.now() - st.startMs) / 1000;
  if (st.palette?.waterTex) st.palette.waterTex.offset.y = -(t * 0.24) % 1;
  for (let i = 0; i < st.anims.length; i += 1) st.anims[i](t);
  st.lifeSystem?.update(t);
  const bw = gl.drawingBufferWidth, bh = gl.drawingBufferHeight;
  if (bw !== st.w || bh !== st.h) { st.w = bw; st.h = bh; st.renderer.setSize(bw, bh, false); }
  st.renderer.setViewport(0, 0, bw, bh);
  const mapMat = new THREE.Matrix4().fromArray(rawMatrix);
  const b = st.map.getBounds();
  const topoEntries = st.topoManager?.entries || [];
  for (let i = 0; i < topoEntries.length; i += 1) {
    if (topoEntries[i].mesh) renderGroupEntry(st, mapMat, topoEntries[i]);
  }
  if (st.lifeSystem) renderGroupEntry(st, mapMat, st.lifeSystem);
  for (let i = 0; i < st.items.length; i += 1) {
    const it = st.items[i];
    if (it.lng < b.getWest() - 0.02 || it.lng > b.getEast() + 0.02 || it.lat < b.getSouth() - 0.02 || it.lat > b.getNorth() + 0.02) continue;
    renderGroupEntry(st, mapMat, it);
  }
  if ((st.anims.length || st.lifeSystem) && st.map.getZoom() >= 13.0) st.map.triggerRepaint();
}

export function createThreeObrasLayer(initialObras = []) {
  const st = { map: null, renderer: null, scene: null, camera: null, palette: null, topoManager: null, lifeSystem: null, items: [], anims: [], pending: initialObras, w: 0, h: 0, namesVisible: true, startMs: performance.now() };
  const rotX = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2);

  const populate = (obras) => {
    if (!st.scene || !st.palette) { st.pending = obras; return; }
    st.items.forEach((it) => st.scene.remove(it.group));
    st.items = [];
    st.anims = [];
    obras.forEach((o) => {
      const entry = buildObraEntry(o, st.palette, st.anims, st.namesVisible, rotX);
      if (entry) { st.scene.add(entry.group); st.items.push(entry); }
    });
    st.topoManager?.setObras(obras);
    st.lifeSystem?.setObras(obras);
    st.map?.triggerRepaint();
  };

  return {
    id: 'obras-three-pbr',
    type: 'custom',
    renderingMode: '3d',
    onAdd(map, gl) {
      st.map = map;
      Object.assign(st, initThreeScene(map, gl));
      st.lifeSystem = createDistrictLifeSystem(rotX, st.palette);
      st.scene.add(st.lifeSystem.group);
      st.topoManager = createTopoExportManager(rotX, () => st.map?.triggerRepaint(), (id, roads) => st.lifeSystem?.addTileRoads(id, roads));
      st.topoManager.entries.forEach((e) => st.scene.add(e.group));
      populate(st.pending);
    },
    render(gl, matrix) { renderThreeFrame(st, gl, matrix); },
    setObras: populate,
    setNamesVisible(vis) {
      st.namesVisible = Boolean(vis);
      st.items.forEach((it) => it.group.traverse((obj) => { if (obj.name === 'obra-nameplate') obj.visible = st.namesVisible; }));
      st.map?.triggerRepaint();
    }
  };
}
