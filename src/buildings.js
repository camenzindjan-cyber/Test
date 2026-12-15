import * as THREE from 'three';

const ROOF_TYPES = new Set(['flat', 'gable']);

function assertPositiveDimension(value, name) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new TypeError(`Building ${name} must be a positive finite number.`);
  }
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
  windowColumns = 2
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
  building.name = 'procedural-building';
  building.position.set(x, 0, z);
  building.userData = { kind: 'test-building', roofType, width, depth, height };

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.84 })
  );
  walls.name = 'building-walls';
  walls.position.y = height / 2;
  walls.castShadow = true;
  walls.receiveShadow = true;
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
    color: '#8eb6c5',
    roughness: 0.32,
    metalness: 0.12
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

  building.traverse((object) => {
    if (!object.isMesh) return;
    meshCount += 1;
    if (object.name.startsWith('building-roof-')) roofCount += 1;
    if (object.name === 'building-window') windowCount += 1;

    const positions = object.geometry?.getAttribute('position');
    if (!positions) {
      invalidVertexCount += 1;
      return;
    }
    for (let index = 0; index < positions.count; index += 1) {
      if (
        !Number.isFinite(positions.getX(index)) ||
        !Number.isFinite(positions.getY(index)) ||
        !Number.isFinite(positions.getZ(index))
      ) invalidVertexCount += 1;
    }
  });

  return {
    meshCount,
    roofCount,
    windowCount,
    invalidVertexCount,
    valid: meshCount >= 2 && roofCount === 1 && invalidVertexCount === 0
  };
}
