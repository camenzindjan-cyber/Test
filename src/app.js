const statusElement = document.querySelector("#engineStatus");
const setStatus = (message, state = "ok") => {
  statusElement.textContent = message;
  statusElement.dataset.state = state;
};

function showFatalError(message, error) {
  console.error(message, error);
  setStatus(message, "error");
}

if (!window.Cesium) {
  showFatalError("CesiumJS konnte nicht geladen werden. CDN-Verbindung prüfen.");
} else {
  try {
    const {
      Viewer,
      Cartesian3,
      Cartographic,
      Color,
      HeadingPitchRoll,
      Math: CesiumMath,
      Transforms
    } = window.Cesium;

    const miami = {
      longitude: -80.1918,
      latitude: 25.7617
    };

    const viewer = new Viewer("cesiumContainer", {
      animation: false,
      baseLayer: false,
      baseLayerPicker: false,
      terrainProvider: new Cesium.EllipsoidTerrainProvider(),
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      timeline: false,
      fullscreenButton: false,
      vrButton: false,
      infoBox: false,
      selectionIndicator: false,
      shouldAnimate: false,
      scene3DOnly: true
    });

    viewer.scene.backgroundColor = Color.fromCssColorString("#071321");
    viewer.scene.globe.baseColor = Color.fromCssColorString("#123047");
    viewer.scene.globe.enableLighting = true;
    viewer.scene.globe.showGroundAtmosphere = true;
    viewer.scene.screenSpaceCameraController.enableCollisionDetection = true;

    function addTestBuilding(name, longitude, latitude, height, color) {
      const position = Cartesian3.fromDegrees(longitude, latitude, height / 2);
      const orientation = Transforms.headingPitchRollQuaternion(
        position,
        new HeadingPitchRoll(0, 0, 0)
      );

      return viewer.entities.add({
        name,
        position,
        orientation,
        box: {
          dimensions: new Cartesian3(55, 55, height),
          material: Color.fromCssColorString(color),
          outline: true,
          outlineColor: Color.fromCssColorString("#d7e8f4")
        },
        description: "Prozedurales Testgebäude. Keine reale Gebäudevermessung."
      });
    }

    // Drei absichtlich einfache Testkörper prüfen Koordinaten, Massstab und Darstellung.
    addTestBuilding("Testgebäude A", -80.1918, 25.7617, 150, "#477b9d");
    addTestBuilding("Testgebäude B", -80.1909, 25.7622, 92, "#6b8c9d");
    addTestBuilding("Testgebäude C", -80.1926, 25.7625, 118, "#8b765d");

    viewer.entities.add({
      name: "Miami-Testzentrum",
      position: Cartesian3.fromDegrees(miami.longitude, miami.latitude, 190),
      point: {
        pixelSize: 8,
        color: Color.fromCssColorString("#f4c66a"),
        outlineColor: Color.BLACK,
        outlineWidth: 2
      },
      label: {
        text: "Miami · Testzentrum",
        font: "13px sans-serif",
        fillColor: Color.WHITE,
        outlineColor: Color.BLACK,
        outlineWidth: 3,
        style: window.Cesium.LabelStyle.FILL_AND_OUTLINE,
        pixelOffset: new Cartesian3(0, -18, 0),
        distanceDisplayCondition: new window.Cesium.DistanceDisplayCondition(0, 30000)
      }
    });

    function flyToMiami(height = 12000, pitch = -48) {
      viewer.camera.flyTo({
        destination: Cartesian3.fromDegrees(miami.longitude, miami.latitude, height),
        orientation: {
          heading: CesiumMath.toRadians(0),
          pitch: CesiumMath.toRadians(pitch),
          roll: 0
        },
        duration: 1.2
      });
    }

    document.querySelector("#viewMiami").addEventListener("click", () => flyToMiami());
    document.querySelector("#viewDowntown").addEventListener("click", () => flyToMiami(2600, -35));

    viewer.scene.renderError.addEventListener((_scene, error) => {
      showFatalError("Renderfehler – Details in der Browser-Konsole.", error);
    });

    viewer.canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      setStatus("WebGL-Kontext verloren. Wiederherstellung wird vom Browser angefordert.", "error");
    });

    viewer.canvas.addEventListener("webglcontextrestored", () => {
      setStatus("WebGL-Kontext wiederhergestellt.", "ok");
    });

    flyToMiami();
    setStatus("CesiumJS bereit · 3 prozedurale Testgebäude · keine externen Kartendaten.");
    window.miami3DViewer = viewer;
  } catch (error) {
    showFatalError("Initialisierung der 3D-Ansicht fehlgeschlagen.", error);
  }
}
