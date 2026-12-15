import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createBuildingGroup, inspectBuildingGeometry } from './buildings.js';
import './style.css';

const mount = document.querySelector('#scene');
const status = document.querySelector('#status');
const resetButton = document.querySelector('#reset-camera');
const menuToggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#scene-menu');

function setStatus(message, isError = false) {
  status.textContent = message;
  status.dataset.state = isError ? 'error' : 'ready';
}

function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#b9d2df');
  scene.fog = new THREE.Fog('#b9d2df', 100, 350);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(17, 16, 22);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'default' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.2, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 7;
  controls.maxDistance = 150;
  controls.maxPolarAngle = Math.PI * 0.48;

  scene.add(new THREE.HemisphereLight('#eaf5ff', '#63715b', 2.1));

  const sun = new THREE.DirectionalLight('#fff1d6', 2.4);
  sun.position.set(-12, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -24;
  sun.shadow.camera.right = 24;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -24;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 64),
    new THREE.MeshStandardMaterial({ color: '#829b76', roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.name = 'test-ground';
  scene.add(ground);

  const grid = new THREE.GridHelper(64, 32, '#536a54', '#71866b');
  grid.position.y = 0.015;
  scene.add(grid);

  const road = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.035, 34),
    new THREE.MeshStandardMaterial({ color: '#414b53', roughness: 0.95 })
  );
  road.position.set(0, 0.025, 0);
  road.receiveShadow = true;
  road.name = 'test-road';
  scene.add(road);

  const lineMaterial = new THREE.MeshBasicMaterial({ color: '#e8dfbd' });
  for (let z = -15; z <= 15; z += 3) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 1.4), lineMaterial);
    dash.position.set(0, 0.055, z);
    scene.add(dash);
  }

  const buildings = [
    { x: -8, z: -7, width: 4.2, depth: 4.5, height: 5.5, wallColor: '#d9b99a', roofColor: '#765b4d', roofType: 'gable', roofHeight: 1.4 },
    { x: 8, z: -8, width: 5, depth: 4, height: 9, wallColor: '#c5d0d5', roofColor: '#59636a', roofType: 'flat' },
    { x: -9, z: 5, width: 5, depth: 4, height: 7.2, wallColor: '#c9a7a0', roofColor: '#725b58', roofType: 'gable', roofHeight: 1.8 },
    { x: 8, z: 6, width: 4.5, depth: 5, height: 4.2, wallColor: '#e0d3ad', roofColor: '#88765e', roofType: 'flat' },
    { x: 15, z: 0, width: 3.5, depth: 4, height: 6.4, wallColor: '#b8c7b7', roofColor: '#586b5b', roofType: 'gable', roofHeight: 1.2 }
  ];

  let validBuildingCount = 0;
  buildings.forEach((data) => {
    const building = createBuildingGroup(data);
    const report = inspectBuildingGeometry(building);
    if (report.valid) validBuildingCount += 1;
    building.userData.geometryReport = report;
    scene.add(building);
  });

  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 24, 16),
    new THREE.MeshStandardMaterial({ color: '#e58c45', roughness: 0.55 })
  );
  marker.position.set(-2.8, 0.68, 7);
  marker.castShadow = true;
  marker.name = 'test-object';
  scene.add(marker);

  const resize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  };
  window.addEventListener('resize', resize);

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menu.hidden = isExpanded;
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.setAttribute('aria-label', isExpanded ? 'Menü einblenden' : 'Menü ausblenden');
  });

  resetButton.addEventListener('click', () => {
    camera.position.set(17, 16, 22);
    controls.target.set(0, 1.2, 0);
    controls.update();
  });

  let animationFrame = 0;
  const render = () => {
    animationFrame = window.requestAnimationFrame(render);
    controls.update();
    renderer.render(scene, camera);
  };
  render();
  setStatus(`3D-Szene bereit · 5 Gebäude · Geometrie geprüft: ${validBuildingCount}/${buildings.length}`);

  return () => {
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener('resize', resize);
    controls.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    scene.traverse((object) => {
      object.geometry?.dispose();
      if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
      else object.material?.dispose();
    });
  };
}

try {
  if (!mount || !status || !resetButton || !menuToggle || !menu) throw new Error('Erforderliche HTML-Elemente fehlen.');
  createScene();
} catch (error) {
  console.error('3D-Testwelt konnte nicht gestartet werden:', error);
  if (status) setStatus('3D-Start fehlgeschlagen. Details stehen in der Browser-Konsole.', true);
}
