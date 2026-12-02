import * as THREE from 'three';
import { sampleRoadPose } from './map.three.roads.js';

const CAR_COLORS = [0xf5b800, 0xf8fafc, 0x0284c7, 0xdc2626, 0xcbd5e1, 0x1e293b, 0x06b6d4, 0xf59e0b, 0x10b981];
const BUS_COLORS = [0x0d5e8c, 0xf5b800, 0x0284c7, 0xe2e8f0, 0x14b8c4];
const MAX_CARS = 76;
const MAX_BUSES = 16;
const MAX_PATROLS = 10;

function makeInstanced(geo, mat, count, parent) {
  const m = new THREE.InstancedMesh(geo, mat, count);
  m.count = 0; m.frustumCulled = false; parent.add(m);
  return m;
}

function createVehicleMeshes(group, P) {
  const mats = {
    body: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.42 }),
    cabin: P.windshield || new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 }),
    white: P.white || new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }),
    navy: P.navy || new THREE.MeshStandardMaterial({ color: 0x04213c, roughness: 0.3 }),
    head: P.led || new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    tail: P.redLight || new THREE.MeshBasicMaterial({ color: 0xef4444 }),
    blueLed: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
    redLed: new THREE.MeshBasicMaterial({ color: 0xff2d2d }),
    shadow: P.aoMat || new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.34, depthWrite: false })
  };
  const shadowGeo = new THREE.PlaneGeometry(1, 1); shadowGeo.rotateX(-Math.PI / 2);
  return {
    carBody: makeInstanced(new THREE.BoxGeometry(2.05, 1.05, 4.8), mats.body, MAX_CARS, group),
    carCab: makeInstanced(new THREE.BoxGeometry(1.78, 0.86, 2.35), mats.cabin, MAX_CARS, group),
    carHead: makeInstanced(new THREE.BoxGeometry(1.68, 0.28, 0.18), mats.head, MAX_CARS, group),
    carTail: makeInstanced(new THREE.BoxGeometry(1.68, 0.26, 0.18), mats.tail, MAX_CARS, group),
    carShad: makeInstanced(shadowGeo, mats.shadow, MAX_CARS, group),
    busBody: makeInstanced(new THREE.BoxGeometry(2.55, 2.75, 10.4), mats.body, MAX_BUSES, group),
    busGlass: makeInstanced(new THREE.BoxGeometry(2.64, 1.0, 9.0), mats.cabin, MAX_BUSES, group),
    busRoof: makeInstanced(new THREE.BoxGeometry(1.65, 0.45, 3.2), mats.white, MAX_BUSES, group),
    busShad: makeInstanced(shadowGeo, mats.shadow, MAX_BUSES, group),
    patBody: makeInstanced(new THREE.BoxGeometry(2.15, 1.12, 5.1), mats.white, MAX_PATROLS, group),
    patCab: makeInstanced(new THREE.BoxGeometry(1.85, 0.9, 2.5), mats.navy, MAX_PATROLS, group),
    patRed: makeInstanced(new THREE.BoxGeometry(0.82, 0.34, 0.42), mats.redLed, MAX_PATROLS, group),
    patBlue: makeInstanced(new THREE.BoxGeometry(0.82, 0.34, 0.42), mats.blueLed, MAX_PATROLS, group),
    patShad: makeInstanced(shadowGeo, mats.shadow, MAX_PATROLS, group)
  };
}

function buildAssignments(roads) {
  const cars = [], buses = [], patrols = [];
  const push = (list, max, item) => { if (list.length < max) list.push(item); };
  roads.forEach((road, idx) => {
    const isMajor = road.kind === 'major';
    const perDir = road.isCoastal ? 5 : isMajor ? 2 : 1;
    for (let dir = 0; dir < 2; dir += 1) {
      for (let k = 0; k < perDir; k += 1) {
        const seed = idx * 17 + dir * 7 + k * 5;
        const speed = (isMajor ? 14.5 : 9.8) + (seed % 5) * 1.1;
        const phase = ((k + dir * 0.47 + (idx % 7) * 0.13) / perDir) * road.length;
        push(cars, MAX_CARS, { roadIdx: idx, speed, phase, reverse: dir === 1, color: CAR_COLORS[seed % CAR_COLORS.length] });
      }
    }
    if (isMajor) {
      const nBus = road.isCoastal ? 3 : 1;
      for (let b = 0; b < nBus; b += 1) {
        push(buses, MAX_BUSES, { roadIdx: idx, speed: 10.5 + (b % 3), phase: ((b + 0.25) / nBus) * road.length, reverse: (buses.length + b) % 2 === 1, color: BUS_COLORS[(idx + b) % BUS_COLORS.length] });
      }
    }
    if (isMajor || idx % 5 === 1) {
      push(patrols, MAX_PATROLS, { roadIdx: idx, speed: 13.4 + (idx % 3), phase: (idx * 131 + 40) % road.length, reverse: idx % 2 === 1, color: 0xf8fafc });
    }
  });
  return { cars, buses, patrols };
}

function exclusionFade(x, z, exclusions) {
  for (let i = 0; i < exclusions.length; i += 1) {
    const ex = exclusions[i], d2 = (x - ex.x) * (x - ex.x) + (z - ex.z) * (z - ex.z);
    if (d2 < ex.r2) return 0.001;
  }
  return 1;
}

function setPart(mesh, idx, dummy, x, y, z, yaw, sx, sy, sz, dx = 0, dz = 0) {
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  dummy.position.set(x + cos * dx + sin * dz, y, z - sin * dx + cos * dz);
  dummy.rotation.set(0, yaw, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix();
  mesh.setMatrixAt(idx, dummy.matrix);
}

function updateCars(st, t, dummy) {
  const { meshes, roads, cars, exclusions } = st;
  for (let i = 0; i < cars.length; i += 1) {
    const v = cars[i], road = roads[v.roadIdx];
    const p = sampleRoadPose(road, v.phase + t * v.speed, road.laneOffset, v.reverse);
    const s = p.scale * exclusionFade(p.x, p.z, exclusions);
    setPart(meshes.carBody, i, dummy, p.x, 0.2 + 0.72 * s, p.z, p.yaw, s, s, s);
    setPart(meshes.carCab, i, dummy, p.x, 0.2 + 1.54 * s, p.z, p.yaw, s, s, s, 0, -0.25 * s);
    setPart(meshes.carHead, i, dummy, p.x, 0.2 + 0.78 * s, p.z, p.yaw, s, s, s, 0, 2.42 * s);
    setPart(meshes.carTail, i, dummy, p.x, 0.2 + 0.8 * s, p.z, p.yaw, s, s, s, 0, -2.42 * s);
    setPart(meshes.carShad, i, dummy, p.x, 0.24, p.z, p.yaw, 3.2 * s, 1, 6.2 * s);
  }
  [meshes.carBody, meshes.carCab, meshes.carHead, meshes.carTail, meshes.carShad].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
}

function updateBusesAndPatrols(st, t, dummy) {
  const { meshes, roads, buses, patrols, exclusions } = st;
  for (let i = 0; i < buses.length; i += 1) {
    const v = buses[i], road = roads[v.roadIdx];
    const p = sampleRoadPose(road, v.phase + t * v.speed, road.laneOffset, v.reverse);
    const s = p.scale * exclusionFade(p.x, p.z, exclusions);
    setPart(meshes.busBody, i, dummy, p.x, 0.2 + 1.58 * s, p.z, p.yaw, s, s, s);
    setPart(meshes.busGlass, i, dummy, p.x, 0.2 + 2.18 * s, p.z, p.yaw, s, s, s, 0, 0.2 * s);
    setPart(meshes.busRoof, i, dummy, p.x, 0.2 + 3.12 * s, p.z, p.yaw, s, s, s, 0, -1.0 * s);
    setPart(meshes.busShad, i, dummy, p.x, 0.24, p.z, p.yaw, 3.8 * s, 1, 12.2 * s);
  }
  const flash = Math.sin(t * 16) > 0;
  for (let i = 0; i < patrols.length; i += 1) {
    const v = patrols[i], road = roads[v.roadIdx];
    const p = sampleRoadPose(road, v.phase + t * v.speed, road.laneOffset, v.reverse);
    const s = p.scale * exclusionFade(p.x, p.z, exclusions);
    const rS = (flash ? 1.25 : 0.45) * s, bS = (flash ? 0.45 : 1.25) * s;
    setPart(meshes.patBody, i, dummy, p.x, 0.2 + 0.78 * s, p.z, p.yaw, s, s, s);
    setPart(meshes.patCab, i, dummy, p.x, 0.2 + 1.65 * s, p.z, p.yaw, s, s, s, 0, -0.22 * s);
    setPart(meshes.patRed, i, dummy, p.x, 0.2 + 2.25 * s, p.z, p.yaw, rS, rS, rS, -0.45 * s, -0.08 * s);
    setPart(meshes.patBlue, i, dummy, p.x, 0.2 + 2.25 * s, p.z, p.yaw, bS, bS, bS, 0.45 * s, -0.08 * s);
    setPart(meshes.patShad, i, dummy, p.x, 0.24, p.z, p.yaw, 3.4 * s, 1, 6.5 * s);
  }
  [meshes.busBody, meshes.busGlass, meshes.busRoof, meshes.busShad, meshes.patBody, meshes.patCab, meshes.patRed, meshes.patBlue, meshes.patShad].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
}

export function createTrafficSystem(parent, palette) {
  const group = new THREE.Group(); parent.add(group);
  const meshes = createVehicleMeshes(group, palette);
  const dummy = new THREE.Object3D(), color = new THREE.Color();
  const st = { meshes, roads: [], cars: [], buses: [], patrols: [], exclusions: [] };
  const setRoads = (roads = []) => {
    st.roads = roads; Object.assign(st, buildAssignments(roads));
    [meshes.carBody, meshes.carCab, meshes.carHead, meshes.carTail, meshes.carShad].forEach((m) => { m.count = st.cars.length; });
    [meshes.busBody, meshes.busGlass, meshes.busRoof, meshes.busShad].forEach((m) => { m.count = st.buses.length; });
    [meshes.patBody, meshes.patCab, meshes.patRed, meshes.patBlue, meshes.patShad].forEach((m) => { m.count = st.patrols.length; });
    st.cars.forEach((v, i) => { color.setHex(v.color); meshes.carBody.setColorAt(i, color); });
    st.buses.forEach((v, i) => { color.setHex(v.color); meshes.busBody.setColorAt(i, color); });
    if (meshes.carBody.instanceColor) meshes.carBody.instanceColor.needsUpdate = true;
    if (meshes.busBody.instanceColor) meshes.busBody.instanceColor.needsUpdate = true;
  };
  return {
    setRoads, setExclusions(ex = []) { st.exclusions = ex; },
    update(t) { if (!st.roads.length) return; updateCars(st, t, dummy); updateBusesAndPatrols(st, t, dummy); }
  };
}
