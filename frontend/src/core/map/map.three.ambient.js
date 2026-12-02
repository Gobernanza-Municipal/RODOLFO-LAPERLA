import * as THREE from 'three';

const BIRD_COUNT = 26;
const BOAT_COUNT = 6;
const CLOUD_COUNT = 7;

function makeInstanced(geo, mat, count, parent) {
  const m = new THREE.InstancedMesh(geo, mat, count);
  m.frustumCulled = false;
  parent.add(m);
  return m;
}

function createSpecs() {
  const hubs = [
    { cx: 140, cz: 460, rx: 320, rz: 140, alt: 32 }, { cx: -260, cz: 180, rx: 360, rz: 190, alt: 46 },
    { cx: 360, cz: -140, rx: 340, rz: 210, alt: 54 }, { cx: -40, cz: -260, rx: 420, rz: 180, alt: 62 }
  ];
  const birds = Array.from({ length: BIRD_COUNT }, (_, i) => {
    const h = hubs[i % hubs.length];
    return {
      cx: h.cx + ((i * 73) % 140) - 70, cz: h.cz + ((i * 59) % 110) - 55,
      rx: h.rx * (0.72 + (i % 5) * 0.14), rz: h.rz * (0.7 + ((i * 3) % 5) * 0.14),
      alt: h.alt + (i % 6) * 4.5, speed: (0.11 + (i % 5) * 0.025) * (i % 2 ? 1 : -1),
      phase: (i * 1.37) % (Math.PI * 2), flapFreq: 7.2 + (i % 4) * 1.15,
      scale: 0.95 + (i % 4) * 0.22, fig8: i % 3 === 0
    };
  });
  const boats = Array.from({ length: BOAT_COUNT }, (_, i) => ({
    baseX: -620 + i * 250, baseZ: 740 + i * 115 + (i % 2) * 85, range: 240 + (i % 3) * 90,
    speed: (0.045 + (i % 3) * 0.015) * (i % 2 ? -1 : 1), phase: i * 1.15, scale: 1.05 + (i % 3) * 0.25
  }));
  const clouds = Array.from({ length: CLOUD_COUNT }, (_, i) => ({
    x0: -950 + i * 310, z: -480 + ((i * 211) % 1150), y: 148 + (i % 4) * 14,
    speed: 5.5 + (i % 3) * 2.2, sx: 58 + (i % 3) * 22, sz: 30 + (i % 4) * 9
  }));
  return { birds, boats, clouds };
}

function createAmbientMeshes(group, P) {
  const whiteMat = P.white || new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const wingMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5, side: THREE.DoubleSide });
  const hullMat = P.navy || new THREE.MeshStandardMaterial({ color: 0x0d5e8c, roughness: 0.35 });
  const wakeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.DoubleSide });
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.22, depthWrite: false });
  const lWingGeo = new THREE.BoxGeometry(3.4, 0.16, 1.05); lWingGeo.translate(-1.7, 0, 0);
  const rWingGeo = new THREE.BoxGeometry(3.4, 0.16, 1.05); rWingGeo.translate(1.7, 0, 0);
  const wakeGeo = new THREE.PlaneGeometry(5.5, 22); wakeGeo.rotateX(-Math.PI / 2);
  return {
    birdBody: makeInstanced(new THREE.ConeGeometry(0.55, 3.2, 5).rotateX(Math.PI / 2), whiteMat, BIRD_COUNT, group),
    wingL: makeInstanced(lWingGeo, wingMat, BIRD_COUNT, group),
    wingR: makeInstanced(rWingGeo, wingMat, BIRD_COUNT, group),
    boatHull: makeInstanced(new THREE.BoxGeometry(4.6, 2.2, 13.5), hullMat, BOAT_COUNT, group),
    boatSail: makeInstanced(new THREE.ConeGeometry(3.4, 9.5, 4), whiteMat, BOAT_COUNT, group),
    boatWake: makeInstanced(wakeGeo, wakeMat, BOAT_COUNT, group),
    clouds: makeInstanced(new THREE.DodecahedronGeometry(1, 1), cloudMat, CLOUD_COUNT, group)
  };
}

function updateBirds(st, t, dummy) {
  const { meshes, birds } = st;
  for (let i = 0; i < birds.length; i += 1) {
    const b = birds[i], a = t * b.speed + b.phase;
    const x = b.cx + Math.cos(a) * b.rx;
    const z = b.cz + (b.fig8 ? Math.sin(a * 2) * b.rz * 0.65 : Math.sin(a) * b.rz);
    const vx = -Math.sin(a) * b.rx * b.speed;
    const vz = (b.fig8 ? Math.cos(a * 2) * 2 * b.rz * 0.65 : Math.cos(a) * b.rz) * b.speed;
    const yaw = Math.atan2(vx, vz);
    const flap = Math.sin(t * b.flapFreq + b.phase) * 0.58 * (Math.sin(t * 0.6 + b.phase) > 0.65 ? 0.15 : 1);
    dummy.position.set(x, b.alt + Math.sin(a * 2 + b.phase) * 3.5, z);
    dummy.rotation.set(0, yaw, 0); dummy.scale.setScalar(b.scale); dummy.updateMatrix();
    meshes.birdBody.setMatrixAt(i, dummy.matrix);
    dummy.rotation.set(0, yaw, flap, 'YXZ'); dummy.updateMatrix();
    meshes.wingL.setMatrixAt(i, dummy.matrix);
    dummy.rotation.set(0, yaw, -flap, 'YXZ'); dummy.updateMatrix();
    meshes.wingR.setMatrixAt(i, dummy.matrix);
  }
  meshes.birdBody.instanceMatrix.needsUpdate = true;
  meshes.wingL.instanceMatrix.needsUpdate = true;
  meshes.wingR.instanceMatrix.needsUpdate = true;
}

function updateBoatsAndClouds(st, t, dummy) {
  const { meshes, boats, clouds } = st;
  for (let i = 0; i < boats.length; i += 1) {
    const bt = boats[i], u = Math.sin(t * bt.speed + bt.phase), du = Math.cos(t * bt.speed + bt.phase) * bt.speed;
    const x = bt.baseX + u * bt.range, z = bt.baseZ + u * bt.range * 0.45;
    const yaw = Math.atan2(du, du * 0.45), bob = Math.sin(t * 2.1 + bt.phase) * 0.35;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    dummy.position.set(x, 1.1 + bob, z); dummy.rotation.set(Math.sin(t * 1.7 + i) * 0.04, yaw, 0); dummy.scale.setScalar(bt.scale); dummy.updateMatrix();
    meshes.boatHull.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x + sin * 0.8, 6.2 + bob, z + cos * 0.8); dummy.updateMatrix();
    meshes.boatSail.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x - sin * 14 * bt.scale, 0.25, z - cos * 14 * bt.scale); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix();
    meshes.boatWake.setMatrixAt(i, dummy.matrix);
  }
  for (let i = 0; i < clouds.length; i += 1) {
    const c = clouds[i];
    const x = (((c.x0 + t * c.speed + 1200) % 2400) + 2400) % 2400 - 1200;
    dummy.position.set(x, c.y, c.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(c.sx, 8.5, c.sz); dummy.updateMatrix();
    meshes.clouds.setMatrixAt(i, dummy.matrix);
  }
  [meshes.boatHull, meshes.boatSail, meshes.boatWake, meshes.clouds].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
}

export function createAmbientSystem(parent, palette) {
  const group = new THREE.Group();
  parent.add(group);
  const st = { meshes: createAmbientMeshes(group, palette), ...createSpecs() };
  const dummy = new THREE.Object3D();
  return { update(t) { updateBirds(st, t, dummy); updateBoatsAndClouds(st, t, dummy); } };
}
