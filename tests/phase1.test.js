import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { createBuildingGroup, inspectBuildingGeometry, inspectMeshTopology, inspectRoofWallConnection } from '../src/buildings.js';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Phase 1 provides a browser entry point and isolated scene module', async () => {
  const html = await read('../index.html');
  const source = await read('../src/main.js');
  assert.match(html, /<html lang="de">/);
  assert.match(html, /src="\/src\/main\.js"/);
  assert.match(source, /new THREE\.Scene\(\)/);
  assert.match(source, /new THREE\.PerspectiveCamera/);
  assert.match(source, /new THREE\.WebGLRenderer/);
  assert.match(source, /new OrbitControls/);
});

test('Phase 1 scene contains ground, road, buildings and basic lighting', async () => {
  const source = await read('../src/main.js');
  const buildings = await read('../src/buildings.js');
  assert.match(source, /test-ground/);
  assert.match(source, /test-road/);
  assert.match(buildings, /kind: 'test-building'/);
  assert.match(source, /HemisphereLight/);
  assert.match(source, /DirectionalLight/);
  assert.match(source, /Geometrie geprüft/);
  assert.match(source, /isReference: true/);
});

test('Phase 1 includes resize handling and a camera reset control', async () => {
  const html = await read('../index.html');
  const source = await read('../src/main.js');
  assert.match(html, /id="reset-camera"/);
  assert.match(source, /addEventListener\('resize'/);
  assert.match(source, /resetButton\.addEventListener\('click'/);
});

test('Phase 1 remains free of real-world city and external map dependencies', async () => {
  const html = await read('../index.html');
  const source = await read('../src/main.js');
  const buildings = await read('../src/buildings.js');
  assert.doesNotMatch(html + source + buildings, /Miami|Kanton Zug|Cesium|Mapbox|Google Maps/i);
});

test('GitHub Pages build uses the repository subpath', async () => {
  const config = await read('../vite.config.js');
  assert.match(config, /base:\s*['"]\/Test\/['"]/);
});

test('Menu can be toggled and the hamburger control is anchored at the top left', async () => {
  const html = await read('../index.html');
  const css = await read('../src/style.css');
  const source = await read('../src/main.js');
  assert.match(html, /id="menu-toggle"/);
  assert.match(html, /aria-controls="scene-menu"/);
  assert.ok(css.includes('.menu-toggle {'));
  assert.ok(css.includes('top: max(14px, env(safe-area-inset-top))'));
  assert.ok(css.includes('left: max(14px, env(safe-area-inset-left))'));
  assert.match(source, /menu\.hidden = isExpanded/);
  assert.match(source, /aria-expanded/);
});

test('Camera supports a substantially larger zoom-out distance', async () => {
  const source = await read('../src/main.js');
  assert.match(source, /controls\.maxDistance = 150/);
  assert.match(source, /new THREE\.Fog\('#b9d2df', 100, 350\)/);
  assert.match(source, /PerspectiveCamera\([^\n]*, 500\)/);
});

test('Procedural buildings create walls, roofs and facade windows', () => {
  const building = createBuildingGroup({
    width: 8, depth: 6, height: 12, roofType: 'gable', roofHeight: 2,
    windowRows: 3, windowColumns: 2
  });
  assert.ok(building.isGroup);
  assert.equal(building.userData.kind, 'test-building');
  assert.equal(building.children.filter((child) => child.name === 'building-window').length, 24);
  assert.equal(building.children.filter((child) => child.name === 'building-door').length, 1);
  const facadeCounts = building.userData.facadeReport.counts;
  assert.deepEqual(Object.keys(facadeCounts).sort(), ['back', 'front', 'left', 'right']);
  assert.ok(Object.values(facadeCounts).every((count) => count > 0));
  assert.ok(building.children.some((child) => child.name === 'building-walls'));
  assert.ok(building.children.some((child) => child.name === 'building-roof-gable'));
});

test('Flat and gable roofs pass geometry validation with finite vertices', () => {
  for (const roofType of ['flat', 'gable']) {
    const building = createBuildingGroup({ width: 5, depth: 4, height: 8, roofType });
    const report = inspectBuildingGeometry(building);
    assert.equal(report.valid, true, JSON.stringify(report.wallTopology));
    assert.equal(report.roofCount, 1);
    assert.equal(report.roofTopology.valid, true, JSON.stringify(report.roofTopology));
    assert.equal(report.roofTopology.boundaryEdgeCount, 0);
    assert.equal(report.roofTopology.nonManifoldEdgeCount, 0);
    assert.equal(report.roofTopology.degenerateTriangleCount, 0);
    assert.equal(report.invalidVertexCount, 0);
    assert.ok(report.meshCount >= 2);
    assert.equal(report.wallTopology.boundaryEdgeCount, 0);
    assert.equal(report.wallTopology.nonManifoldEdgeCount, 0);
  }
});

test('Building generator rejects invalid dimensions and unsupported roof types', () => {
  assert.throws(() => createBuildingGroup({ width: 0, depth: 4, height: 8 }), /width/);
  assert.throws(() => createBuildingGroup({ width: 5, depth: 4, height: -1 }), /height/);
  assert.throws(() => createBuildingGroup({ width: 5, depth: 4, height: 8, roofType: 'dome' }), /Unsupported roof type/);
});

test('Geometry inspection rejects non-groups', () => {
  assert.throws(() => inspectBuildingGeometry(new THREE.Mesh()), /THREE.Group/);
});

test('Phase 3 exposes mobile viewport, fullscreen and keyboard controls', async () => {
  const html = await read('../index.html');
  const css = await read('../src/style.css');
  const source = await read('../src/main.js');
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /id="fullscreen-toggle"/);
  assert.match(source, /controls\.touches\.ONE = THREE\.TOUCH\.ROTATE/);
  assert.match(source, /controls\.touches\.TWO = THREE\.TOUCH\.DOLLY_PAN/);
  assert.match(source, /controls\.listenToKeyEvents\(window\)/);
  assert.match(source, /app\.requestFullscreen/);
  assert.match(source, /app-fullscreen/);
  assert.match(css, /height: 100dvh/);
});

test('Phase 3 responds to orientation and visual viewport changes', async () => {
  const source = await read('../src/main.js');
  assert.match(source, /addEventListener\('orientationchange', resize\)/);
  assert.match(source, /visualViewport\?\.addEventListener\('resize', resize\)/);
});

test('Reference building records a consistent rectangular footprint and closed body', () => {
  const building = createBuildingGroup({
    width: 8, depth: 6, height: 10, roofType: 'flat', isReference: true
  });
  assert.equal(building.name, 'reference-building');
  assert.equal(building.userData.isReference, true);
  assert.deepEqual(building.userData.footprint, { minX: -4, maxX: 4, minZ: -3, maxZ: 3 });
  assert.equal(building.userData.wallBaseY, 0);
  assert.equal(building.userData.wallTopY, 10);
  const walls = building.getObjectByName('building-walls');
  const report = inspectMeshTopology(walls);
  assert.equal(report.valid, true);
  assert.equal(report.boundaryEdgeCount, 0);
  assert.equal(report.nonManifoldEdgeCount, 0);
  assert.equal(report.degenerateTriangleCount, 0);
});

test('Topology inspection detects an open wall mesh', () => {
  const building = createBuildingGroup({ width: 8, depth: 6, height: 10, roofType: 'flat' });
  const walls = building.getObjectByName('building-walls');
  const positions = walls.geometry.getAttribute('position').array;
  walls.geometry.setAttribute('position', new THREE.Float32BufferAttribute(Array.from(positions).slice(0, -9), 3));
  const report = inspectMeshTopology(walls);
  assert.equal(report.valid, false);
  assert.ok(report.boundaryEdgeCount > 0);
});


test('Reference facade places glazing on all four sides and avoids the entrance zone', () => {
  const building = createBuildingGroup({
    width: 4.2, depth: 4.5, height: 5.5, roofType: 'gable',
    windowRows: 2, windowColumns: 2, isReference: true
  });
  const report = inspectBuildingGeometry(building);
  assert.equal(report.valid, true);
  assert.equal(report.doorCount, 1);
  assert.equal(report.allFacadesHaveWindows, true);
  assert.deepEqual(report.facadeWindowCounts, { front: 2, back: 4, left: 4, right: 4 });
  const door = building.getObjectByName('building-door');
  const frontWindows = building.children.filter((child) =>
    child.name === 'building-window' && child.userData.facade === 'front'
  );
  assert.ok(frontWindows.every((window) => window.position.y - 0.82 / 2 >= door.userData.height + 0.08));
});

test('Facade opening counts remain zero when windows are disabled but door remains present', () => {
  const building = createBuildingGroup({
    width: 5, depth: 4, height: 8, roofType: 'flat',
    windowRows: 0, windowColumns: 0
  });
  const report = inspectBuildingGeometry(building);
  assert.equal(report.doorCount, 1);
  assert.equal(report.windowCount, 0);
  assert.equal(report.allFacadesHaveWindows, false);
  assert.equal(report.valid, false);
});

test('Facade and entrance openings are real gaps in the wall mesh', () => {
  const building = createBuildingGroup({
    width: 4.2, depth: 4.5, height: 5.5, roofType: 'gable',
    windowRows: 2, windowColumns: 2, isReference: true
  });
  const walls = building.getObjectByName('building-walls');
  const door = building.getObjectByName('building-door');
  building.updateMatrixWorld(true);
  const raycaster = new THREE.Raycaster();
  const frontWindow = building.children.find((child) =>
    child.name === 'building-window' && child.userData.facade === 'front'
  );
  assert.ok(frontWindow, 'reference building should have a front window');
  const windowOrigin = frontWindow.position.clone().add(new THREE.Vector3(0, 0, 1));
  raycaster.set(windowOrigin, new THREE.Vector3(0, 0, -1));
  assert.equal(raycaster.intersectObject(walls, false).length, 0,
    'ray through glazing should pass through the wall opening');
  const doorOrigin = new THREE.Vector3(0, door.userData.height / 2, 4);
  raycaster.set(doorOrigin, new THREE.Vector3(0, 0, -1));
  const doorHits = raycaster.intersectObject(walls, false);
  assert.ok(doorHits.length > 0 && doorHits[0].distance > 5.5,
    'ray through entrance should miss the front wall and only reach the rear wall');
});

test('Gable roof preserves hard edges with flat face normals', () => {
  const building = createBuildingGroup({
    width: 5, depth: 4, height: 8, roofType: 'gable', roofHeight: 1.5
  });
  const roof = building.getObjectByName('building-roof-gable');
  const positions = roof.geometry.getAttribute('position');
  const normals = roof.geometry.getAttribute('normal');
  assert.equal(positions.count, 24);
  for (let triangle = 0; triangle < positions.count; triangle += 3) {
    const first = new THREE.Vector3().fromBufferAttribute(normals, triangle);
    const second = new THREE.Vector3().fromBufferAttribute(normals, triangle + 1);
    const third = new THREE.Vector3().fromBufferAttribute(normals, triangle + 2);
    assert.ok(first.distanceTo(second) < 1e-6);
    assert.ok(first.distanceTo(third) < 1e-6);
  }
  const gableNormal = new THREE.Vector3().fromBufferAttribute(normals, 0);
  const slopeNormal = new THREE.Vector3().fromBufferAttribute(normals, 6);
  assert.ok(gableNormal.dot(slopeNormal) < 0.99,
    'gable end and roof slope must retain a hard edge');
});


test('Flat and gable roofs meet the wall top and cover the complete footprint', () => {
  for (const roofType of ['flat', 'gable']) {
    const building = createBuildingGroup({
      x: 3, z: -2, width: 5, depth: 4, height: 8,
      roofType, roofHeight: 1.5, isReference: true
    });
    const report = inspectRoofWallConnection(building);
    assert.equal(report.valid, true, JSON.stringify(report));
    assert.equal(report.wallReachesRoofEave, true);
    assert.equal(report.roofStartsAtWallTop, true);
    assert.equal(report.roofCoversFootprint, true);
    assert.ok(report.overhang.left > 0);
    assert.ok(report.overhang.right > 0);
    assert.ok(report.overhang.front > 0);
    assert.ok(report.overhang.back > 0);
    assert.equal(inspectBuildingGeometry(building).valid, true);
  }
});

test('Roof-wall inspection detects a vertical gap above the wall', () => {
  const building = createBuildingGroup({
    width: 5, depth: 4, height: 8, roofType: 'gable', roofHeight: 1.5
  });
  building.getObjectByName('building-roof-gable').position.y += 0.25;
  const report = inspectRoofWallConnection(building);
  assert.equal(report.valid, false);
  assert.equal(report.wallReachesRoofEave, true);
  assert.equal(report.roofStartsAtWallTop, false);
  assert.equal(inspectBuildingGeometry(building).valid, false);
});
