import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../src/style.css", import.meta.url), "utf8");

test("HTML entry point loads the pinned CesiumJS version before the app module", () => {
  const cesiumScript = html.indexOf("/Build/Cesium/Cesium.js");
  const appModule = html.indexOf('src="./src/app.js"');

  assert.notEqual(cesiumScript, -1);
  assert.notEqual(appModule, -1);
  assert.ok(cesiumScript < appModule);
  assert.match(html, /cesiumjs\/releases\/1\.148\.1\/Build\/Cesium\/Cesium\.js/);
});

test("prototype initializes a Miami view and procedural test buildings", () => {
  assert.match(app, /longitude: -80\.1918/);
  assert.match(app, /addTestBuilding\(/);
  assert.match(app, /new Viewer\(/);
  assert.match(app, /new Cartesian2\(0, -18\)/);
});

test("prototype exposes render and WebGL context diagnostics", () => {
  assert.match(app, /renderError/);
  assert.match(app, /webglcontextlost/);
  assert.match(app, /webglcontextrestored/);
});

test("mobile layout rules are present", () => {
  assert.match(styles, /@media \(max-width: 600px\)/);
});
