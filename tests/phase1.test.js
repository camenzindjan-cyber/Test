import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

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
  assert.match(source, /test-ground/);
  assert.match(source, /test-road/);
  assert.match(source, /test-building/);
  assert.match(source, /HemisphereLight/);
  assert.match(source, /DirectionalLight/);
  assert.match(source, /5 Testgebäude/);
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
  assert.doesNotMatch(html + source, /Miami|Kanton Zug|Cesium|Mapbox|Google Maps/i);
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
