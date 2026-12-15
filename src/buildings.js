import * as THREE from 'three';

const ROOF_TYPES = new Set(['flat', 'gable']);

function assertPositiveDimension(value, name) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new TypeError(`Building ${name} must be a positive finite number.`);
  }
}

function coordinateKey(x, y, z) {
  const precision = 1e-6;
  return [x, y, z].map((value) => Math.round(value / precision)).join(',');
}

/**
 * Checks a triangle mesh after welding vertices by position.
 * This catches open and non-manifold edges even when render vertices are
 * duplicated for hard normals or separate material groups.
 */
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
      edges.set(edgeKey, (edges.get(edgeKey) ?? 0) + 1);
    }
  }

  for (const count of edges.values()) {
    if (count === 1) boundaryEdgeCount += 1;
    else if (count !== 2) nonManifoldEdgeCount += 1;
  }

  return {
    valid: invalidVertexCount === 0 && boundaryEdgeCount === 0 &&
      nonManifoldEdgeCount === 0 && degenerateTriangleCount === 0 &&
      duplicateTriangleCount === 0,
    vertexCount: positions.count,
    triangleCount,
    boundaryEdgeCount,
    nonManifoldEdgeCount,
    degenerateTriangleCount,
    duplicateTriangleCount,
    invalidVertexCount
  };
}

function createGableRoof(width, depth, wallHeight, roofHeight, color) {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const ridgeY = wallHeight + roofHeight;
  const vertices = [
    -halfWidth, wallHeight, -halfDepth,
     halfWidth, wallHeight, -halfDepth,
     0, ridgeY, -halfDepth,
    -halfWidth, wallHeight, halfDepth,
     halfWidth, wallHeight, halfDepth,
     0, ridgeY, halfDepth
  ];
  const indices = [
    0, 2, 1, 3, 4, 5,
    0, 3, 5, 0, 5, 2,
    1, 2, 5, 1, 5, 4,
    0, 1, 4, 0, 4, 3
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const roof = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.88, side: THREE.DoubleSide })
  );
  roof.name = 'building-roof-gable';
  roof.castShadow = true;
  roof.receiveShadow = true;
  return roof;
}

export function createBuildingGroup({
  x = 0,
  z = 0,
  width,
  depth,
  height,
  wallColor = '#c9cfd0',
  roofColor = '#66584e',
  roofType = 'gable',
  roofHeight = Math.max(0.8, height * 0.22),
  windowRows = 2,
  windowColumns = 2,
  isReference = false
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

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.84 })
  );
  walls.name = 'building-walls';
  walls.position.y = height / 2;
  walls.castShadow = true;
  walls.receiveShadow = true;
  walls.userData.role = 'closed-building-body';
  building.add(walls);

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

  const windowMaterial = new THREE.MeshStandardMaterial({
    color: '#8eb6c5', roughness: 0.32, metalness: 0.12
  });
  const windowWidth = Math.min(0.72, width / Math.max(2, windowColumns + 1) * 0.55);
  const windowHeight = Math.min(0.82, height / Math.max(2, windowRows + 1) * 0.45);
  for (let row = 0; row < windowRows; row += 1) {
    for (let column = 0; column < windowColumns; column += 1) {
      const windowMesh = new THREE.Mesh(
        new THREE.BoxGeometry(windowWidth, windowHeight, 0.045),
        windowMaterial
      );
      windowMesh.name = 'building-window';
      windowMesh.position.set(
        -width / 2 + (column + 1) * width / (windowColumns + 1),
        height * (row + 1) / (windowRows + 1),
        depth / 2 + 0.026
      );
      building.add(windowMesh);
    }
  }

  return building;
}

export function inspectBuildingGeometry(building) {
  if (!building?.isGroup) throw new TypeError('Expected a THREE.Group building.');

  let meshCount = 0;
  let invalidVertexCount = 0;
  let windowCount = 0;
  let roofCount = 0;
  let wallTopology = null;

  building.traverse((object) => {
    if (!object.isMesh) return;
    meshCount += 1;
    if (object.name.startsWith('building-roof-')) roofCount += 1;
    if (object.name === 'building-window') windowCount += 1;
    if (object.name === 'building-walls') {
      wallTopology = inspectMeshTopology(object);
      invalidVertexCount += wallTopology.invalidVertexCount;
    }
  });

  return {
    meshCount, roofCount, windowCount, invalidVertexCount, wallTopology,
    valid: meshCount >= 2 && roofCount === 1 && wallTopology?.valid === true &&
      invalidVertexCount === 0
  };
}
