import * as THREE from 'three';

const ROOF_TYPES = new Set(['flat', 'gable']);
const FACADES = ['front', 'back', 'left', 'right'];

function assertPositiveDimension(value, name) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new TypeError(`Building ${name} must be a positive finite number.`);
  }
}

function coordinateKey(x, y, z) {
  const precision = 1e-6;
  return [x, y, z].map((value) => Math.round(value / precision)).join(',');
}

export function inspectMeshTopology(mesh) {
  if (!mesh?.isMesh || !mesh.geometry?.isBufferGeometry) {
    throw new TypeError('Expected a THREE.Mesh with BufferGeometry.');
  }
  const geometry = mesh.geometry;
  const positions = geometry.getAttribute('position');
  if (!positions || positions.count < 3) {
    return {
      valid: false, vertexCount: positions?.count ?? 0, triangleCount: 0,
      boundaryEdgeCount: 0, nonManifoldEdgeCount: 0,
      degenerateTriangleCount: 0, duplicateTriangleCount: 0, invalidVertexCount: 1
    };
  }

  const index = geometry.getIndex();
  const vertexCount = index ? index.count : positions.count;
  const triangleCount = Math.floor(vertexCount / 3);
  const edges = new Map();
  const faces = new Set();
  let boundaryEdgeCount = 0;
  let nonManifoldEdgeCount = 0;
  let degenerateTriangleCount = 0;
  let duplicateTriangleCount = 0;
  let invalidVertexCount = vertexCount % 3;

  const readVertex = (offset) => {
    const sourceIndex = index ? index.getX(offset) : offset;
    const x = positions.getX(sourceIndex);
    const y = positions.getY(sourceIndex);
    const z = positions.getZ(sourceIndex);
    if (![x, y, z].every(Number.isFinite)) invalidVertexCount += 1;
    return { key: coordinateKey(x, y, z), x, y, z };
  };

  for (let triangle = 0; triangle < triangleCount; triangle += 1) {
    const vertices = [
      readVertex(triangle * 3),
      readVertex(triangle * 3 + 1),
      readVertex(triangle * 3 + 2)
    ];
    const keys = vertices.map((vertex) => vertex.key);
    if (new Set(keys).size !== 3) {
      degenerateTriangleCount += 1;
      continue;
    }
    const [a, b, c] = vertices;
    const ab = new THREE.Vector3(b.x - a.x, b.y - a.y, b.z - a.z);
    const ac = new THREE.Vector3(c.x - a.x, c.y - a.y, c.z - a.z);
    if (ab.cross(ac).lengthSq() <= 1e-18) degenerateTriangleCount += 1;
    const faceKey = [...keys].sort().join('|');
    if (faces.has(faceKey)) duplicateTriangleCount += 1;
    faces.add(faceKey);
    for (const [start, end] of [[keys[0], keys[1]], [keys[1], keys[2]], [keys[2], keys[0]]]) {
      const edgeKey = start < end ? `${start}|${end}` : `${end}|${start}`;
      const existing = edges.get(edgeKey);
      if (existing) existing.count += 1;
      else edges.set(edgeKey, { count: 1, start: vertices[[keys[0], keys[1], keys[2]].indexOf(start)], end: vertices[[keys[0], keys[1], keys[2]].indexOf(end)] });
    }
  }

  const boundaryEdgeSamples = [];
  for (const edge of edges.values()) {
    if (edge.count === 1) {
      boundaryEdgeCount += 1;
      if (boundaryEdgeSamples.length < 24) {
        boundaryEdgeSamples.push({
          start: [edge.start.x, edge.start.y, edge.start.z],
          end: [edge.end.x, edge.end.y, edge.end.z]
        });
      }
    } else if (edge.count !== 2) nonManifoldEdgeCount += 1;
  }
  return {
    valid: invalidVertexCount === 0 && boundaryEdgeCount === 0 &&
      nonManifoldEdgeCount === 0 && degenerateTriangleCount === 0 &&
      duplicateTriangleCount === 0,
    vertexCount: positions.count, triangleCount, boundaryEdgeCount,
    nonManifoldEdgeCount, degenerateTriangleCount, duplicateTriangleCount,
    invalidVertexCount, boundaryEdgeSamples
  };
}

function createGableRoof(width, depth, wallHeight, roofHeight, color) {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const ridgeY = wallHeight + roofHeight;
  const vertices = [
    -halfWidth, wallHeight, -halfDepth, halfWidth, wallHeight, -halfDepth,
    0, ridgeY, -halfDepth, -halfWidth, wallHeight, halfDepth,
    halfWidth, wallHeight, halfDepth, 0, ridgeY, halfDepth
  ];
  const indices = [
    0, 2, 1, 3, 4, 5, 0, 3, 5, 0, 5, 2,
    1, 2, 5, 1, 5, 4, 0, 1, 4, 0, 4, 3
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  const flatGeometry = geometry.toNonIndexed();
  geometry.dispose();
  flatGeometry.computeVertexNormals();
  const roof = new THREE.Mesh(
    flatGeometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.88, side: THREE.DoubleSide, flatShading: true })
  );
  roof.name = 'building-roof-gable';
  roof.castShadow = true;
  roof.receiveShadow = true;
  return roof;
}

function createFacadeWindow(building, facade, horizontal, y, windowWidth, windowHeight, wallDepth, material) {
  const sideFacade = facade === 'left' || facade === 'right';
  const geometry = sideFacade
    ? new THREE.BoxGeometry(0.045, windowHeight, windowWidth)
    : new THREE.BoxGeometry(windowWidth, windowHeight, 0.045);
  const windowMesh = new THREE.Mesh(geometry, material);
  windowMesh.name = 'building-window';
  windowMesh.userData.facade = facade;
  windowMesh.userData.role = 'facade-glazing';
  const offset = wallDepth / 2 + 0.026;
  if (facade === 'front') windowMesh.position.set(horizontal, y, offset);
  if (facade === 'back') windowMesh.position.set(horizontal, y, -offset);
  if (facade === 'right') windowMesh.position.set(offset, y, horizontal);
  if (facade === 'left') windowMesh.position.set(-offset, y, horizontal);
  windowMesh.castShadow = false;
  windowMesh.receiveShadow = true;
  building.add(windowMesh);
}

function createFacadeDoor(building, width, height, depth) {
  const doorWidth = Math.min(1.05, width * 0.28);
  const doorHeight = Math.min(2.2, height * 0.42);
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth, doorHeight, 0.07),
    new THREE.MeshStandardMaterial({ color: '#594337', roughness: 0.78 })
  );
  door.name = 'building-door';
  door.userData.facade = 'front';
  door.userData.role = 'facade-door';
  door.userData.width = doorWidth;
  door.userData.height = doorHeight;
  door.position.set(0, doorHeight / 2, depth / 2 + 0.04);
  door.castShadow = true;
  door.receiveShadow = true;
  building.add(door);
  return { width: doorWidth, height: doorHeight };
}

function createWallFacade(width, height, openings, thickness) {
  const half = thickness / 2;
  const epsilon = 1e-8;
  const xValues = [-width / 2, width / 2];
  const yValues = [0, height];
  for (const opening of openings) {
    const left = opening.x - opening.width / 2;
    const right = opening.x + opening.width / 2;
    const bottom = opening.y;
    const top = opening.y + opening.height;
    if (left < -width / 2 - epsilon || right > width / 2 + epsilon ||
        bottom < -epsilon || top > height + epsilon || opening.width <= 0 || opening.height <= 0) {
      throw new RangeError('Facade opening must fit inside the facade.');
    }
    xValues.push(left, right);
    yValues.push(bottom, top);
  }
  const uniqueSorted = (values) => [...new Set(values.map((value) => Number(value.toFixed(8))))].sort((a, b) => a - b);
  const xs = uniqueSorted(xValues);
  const ys = uniqueSorted(yValues);
  const occupied = [];
  const cellKey = (i, j) => i + ',' + j;

  for (let j = 0; j < ys.length - 1; j += 1) {
    for (let i = 0; i < xs.length - 1; i += 1) {
      const centerX = (xs[i] + xs[i + 1]) / 2;
      const centerY = (ys[j] + ys[j + 1]) / 2;
      const isOpening = openings.some((opening) =>
        centerX > opening.x - opening.width / 2 - epsilon &&
        centerX < opening.x + opening.width / 2 + epsilon &&
        centerY > opening.y - epsilon &&
        centerY < opening.y + opening.height + epsilon
      );
      if (!isOpening) occupied.push({ i, j, key: cellKey(i, j) });
    }
  }

  const occupiedSet = new Set(occupied.map((cell) => cell.key));
  const positions = [];
  const point = (x, y, z) => ({ x, y, z });
  const triangle = (a, b, c) => positions.push(
    a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z
  );
  const quad = (a, b, c, d) => {
    triangle(a, b, c);
    triangle(a, c, d);
  };
  const front = (x, y) => point(x, y, half);
  const back = (x, y) => point(x, y, -half);

  for (const { i, j } of occupied) {
    const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1];
    quad(front(x0, y0), front(x1, y0), front(x1, y1), front(x0, y1));
    quad(back(x0, y0), back(x0, y1), back(x1, y1), back(x1, y0));

    const hasLeft = i > 0 && occupiedSet.has(cellKey(i - 1, j));
    const hasRight = i < xs.length - 2 && occupiedSet.has(cellKey(i + 1, j));
    const hasBottom = j > 0 && occupiedSet.has(cellKey(i, j - 1));
    const hasTop = j < ys.length - 2 && occupiedSet.has(cellKey(i, j + 1));

    if (!hasLeft) quad(back(x0, y0), front(x0, y0), front(x0, y1), back(x0, y1));
    if (!hasRight) quad(back(x1, y0), back(x1, y1), front(x1, y1), front(x1, y0));
    if (!hasBottom) quad(back(x0, y0), back(x1, y0), front(x1, y0), front(x0, y0));
    if (!hasTop) quad(back(x0, y1), front(x0, y1), front(x1, y1), back(x1, y1));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function createClosedWallMesh({ width, depth, height, door, windows, color }) {
  const thickness = Math.min(0.22, Math.max(0.14, Math.min(width, depth) * 0.035));
  const facadeGeometries = [
    { width, openings: [door, ...windows.front], rotation: 0, x: 0, z: depth / 2 },
    { width, openings: windows.back, rotation: Math.PI, x: 0, z: -depth / 2 },
    { width: depth, openings: windows.right, rotation: Math.PI / 2, x: width / 2, z: 0 },
    { width: depth, openings: windows.left, rotation: -Math.PI / 2, x: -width / 2, z: 0 }
  ];
  const positions = [];
  const facadeTopology = [];
  for (const facade of facadeGeometries) {
    const geometry = createWallFacade(facade.width, height, facade.openings, thickness);
    geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(facade.rotation));
    geometry.translate(facade.x, 0, facade.z);
    const diagnosticMesh = new THREE.Mesh(geometry);
    facadeTopology.push({
      facade: facade.rotation === 0 ? 'front' :
        facade.rotation === Math.PI ? 'back' :
        facade.rotation > 0 ? 'right' : 'left',
      ...inspectMeshTopology(diagnosticMesh)
    });
    const attribute = geometry.getAttribute('position');
    for (let i = 0; i < attribute.count; i += 1) {
      positions.push(attribute.getX(i), attribute.getY(i), attribute.getZ(i));
    }
    geometry.dispose();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  const walls = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.84, side: THREE.DoubleSide })
  );
  walls.name = 'building-walls';
  walls.castShadow = true;
  walls.receiveShadow = true;
  walls.userData.role = 'four-facade-solid-wall-shell';
  walls.userData.facadeTopology = facadeTopology;
  walls.userData.openingCount = 1 + FACADES.reduce((sum, facade) => sum + windows[facade].length, 0);
  return walls;
}

function createFacades(building, { width, depth, height, windowRows, windowColumns, wallColor }) {
  const material = new THREE.MeshStandardMaterial({
    color: '#8eb6c5', roughness: 0.32, metalness: 0.12
  });
  const frontDoor = createFacadeDoor(building, width, height, depth);
  const counts = Object.fromEntries(FACADES.map((facade) => [facade, 0]));
  const openings = Object.fromEntries(FACADES.map((facade) => [facade, []]));

  for (const facade of FACADES) {
    const facadeWidth = facade === 'front' || facade === 'back' ? width : depth;
    const windowWidth = Math.min(0.72, facadeWidth / (windowColumns + 1) * 0.55);
    const windowHeight = Math.min(0.82, height / (windowRows + 1) * 0.45);
    for (let row = 0; row < windowRows; row += 1) {
      for (let column = 0; column < windowColumns; column += 1) {
        const horizontal = -facadeWidth / 2 + (column + 1) * facadeWidth / (windowColumns + 1);
        const y = height * (row + 1) / (windowRows + 1);
        const isFrontDoorZone = facade === 'front' && row === 0 &&
          Math.abs(horizontal) < (frontDoor.width / 2 + windowWidth / 2 + 0.08) &&
          y - windowHeight / 2 < frontDoor.height + 0.08;
        if (isFrontDoorZone) continue;
        createFacadeWindow(building, facade, horizontal, y, windowWidth, windowHeight,
          facade === 'front' || facade === 'back' ? depth : width, material);
        openings[facade].push({ x: horizontal, y: y - windowHeight / 2, width: windowWidth, height: windowHeight });
        counts[facade] += 1;
      }
    }
  }
  building.add(createClosedWallMesh({
    width, depth, height, door: { x: 0, y: 0, width: frontDoor.width, height: frontDoor.height },
    windows: openings, color: wallColor
  }));
  return { counts, doorCount: 1 };
}

export function createBuildingGroup({
  x = 0, z = 0, width, depth, height,
  wallColor = '#c9cfd0', roofColor = '#66584e',
  roofType = 'gable', roofHeight = Math.max(0.8, height * 0.22),
  windowRows = 2, windowColumns = 2, isReference = false
}) {
  assertPositiveDimension(width, 'width');
  assertPositiveDimension(depth, 'depth');
  assertPositiveDimension(height, 'height');
  if (!ROOF_TYPES.has(roofType)) throw new TypeError(`Unsupported roof type: ${roofType}`);
  if (!Number.isFinite(x) || !Number.isFinite(z)) throw new TypeError('Building position must be finite.');
  if (!Number.isInteger(windowRows) || windowRows < 0 || !Number.isInteger(windowColumns) || windowColumns < 0) {
    throw new TypeError('Window rows and columns must be non-negative integers.');
  }
  if (roofType === 'gable') assertPositiveDimension(roofHeight, 'roofHeight');

  const building = new THREE.Group();
  building.name = isReference ? 'reference-building' : 'procedural-building';
  building.position.set(x, 0, z);
  building.userData = {
    kind: 'test-building', isReference, roofType, width, depth, height,
    footprint: { minX: -width / 2, maxX: width / 2, minZ: -depth / 2, maxZ: depth / 2 },
    wallBaseY: 0, wallTopY: height
  };

  if (roofType === 'gable') {
    building.add(createGableRoof(width * 1.06, depth * 1.06, height, roofHeight, roofColor));
  } else {
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(width * 1.04, 0.22, depth * 1.04),
      new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.9 })
    );
    roof.name = 'building-roof-flat';
    roof.position.y = height + 0.11;
    roof.castShadow = true;
    roof.receiveShadow = true;
    building.add(roof);
  }

  const facadeReport = createFacades(building, { width, depth, height, windowRows, windowColumns, wallColor });
  building.userData.facadeReport = facadeReport;
  return building;
}


export function inspectRoofWallConnection(building, tolerance = 1e-5) {
  if (!building?.isGroup) throw new TypeError('Expected a THREE.Group building.');
  if (!Number.isFinite(tolerance) || tolerance < 0) {
    throw new TypeError('Tolerance must be a non-negative finite number.');
  }
  const roof = building.children.find((child) => child.isMesh && child.name.startsWith('building-roof-'));
  const walls = building.getObjectByName('building-walls');
  if (!roof || !walls) return { valid: false, reason: 'Roof or wall mesh is missing.' };

  building.updateMatrixWorld(true);
  const roofBounds = new THREE.Box3().setFromObject(roof);
  const wallBounds = new THREE.Box3().setFromObject(walls);
  const footprint = building.userData.footprint;
  const wallTopY = building.position.y + building.userData.wallTopY;
  const expected = {
    minX: building.position.x + footprint.minX,
    maxX: building.position.x + footprint.maxX,
    minZ: building.position.z + footprint.minZ,
    maxZ: building.position.z + footprint.maxZ
  };
  const roofCoversFootprint =
    roofBounds.min.x <= expected.minX + tolerance &&
    roofBounds.max.x >= expected.maxX - tolerance &&
    roofBounds.min.z <= expected.minZ + tolerance &&
    roofBounds.max.z >= expected.maxZ - tolerance;
  const wallReachesRoofEave = Math.abs(wallBounds.max.y - wallTopY) <= tolerance;
  const roofStartsAtWallTop = Math.abs(roofBounds.min.y - wallTopY) <= tolerance;

  return {
    valid: roofCoversFootprint && wallReachesRoofEave && roofStartsAtWallTop,
    roofCoversFootprint, wallReachesRoofEave, roofStartsAtWallTop,
    wallTopY, roofBottomY: roofBounds.min.y,
    roofBounds: { min: roofBounds.min.toArray(), max: roofBounds.max.toArray() },
    overhang: {
      left: expected.minX - roofBounds.min.x,
      right: roofBounds.max.x - expected.maxX,
      front: expected.minZ - roofBounds.min.z,
      back: roofBounds.max.z - expected.maxZ
    }
  };
}

export function inspectBuildingGeometry(building) {
  if (!building?.isGroup) throw new TypeError('Expected a THREE.Group building.');
  let meshCount = 0;
  let invalidVertexCount = 0;
  let windowCount = 0;
  let doorCount = 0;
  let roofCount = 0;
  let roofTopology = null;
  let wallTopology = null;
  const facadeWindowCounts = Object.fromEntries(FACADES.map((facade) => [facade, 0]));

  building.traverse((object) => {
    if (!object.isMesh) return;
    meshCount += 1;
    if (object.name.startsWith('building-roof-')) {
      roofCount += 1;
      roofTopology = inspectMeshTopology(object);
      invalidVertexCount += roofTopology.invalidVertexCount;
    }
    if (object.name === 'building-window') {
      windowCount += 1;
      if (facadeWindowCounts[object.userData.facade] !== undefined) {
        facadeWindowCounts[object.userData.facade] += 1;
      }
    }
    if (object.name === 'building-door') doorCount += 1;
    if (object.name === 'building-walls') {
      wallTopology = inspectMeshTopology(object);
      wallTopology.facadeTopology = object.userData.facadeTopology;
      invalidVertexCount += wallTopology.invalidVertexCount;
    }
  });

  const allFacadesHaveWindows = FACADES.every((facade) => facadeWindowCounts[facade] > 0);
  const roofWallConnection = inspectRoofWallConnection(building);
  return {
    meshCount, roofCount, windowCount, doorCount, facadeWindowCounts,
    allFacadesHaveWindows, invalidVertexCount, roofTopology, wallTopology, roofWallConnection,
    valid: meshCount >= 2 && roofCount === 1 && roofTopology?.valid === true &&
      wallTopology?.valid === true && roofWallConnection.valid && invalidVertexCount === 0 &&
      allFacadesHaveWindows && doorCount === 1
  };
}
