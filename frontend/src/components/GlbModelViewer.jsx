import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

function disposeModel(model) {
  model.traverse((object) => {
    if (!object.isMesh) {
      return;
    }

    object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value?.isTexture) {
          value.dispose();
        }
      });
      material.dispose();
    });
  });
}

function GlbModelViewer({ label, modelUrl, scale = 2.5, verticalOffset = 0 }) {
  const sceneRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isInView = useInView(sceneRef, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const host = sceneRef.current;
    if (!host || !isInView) {
      return undefined;
    }

    setIsLoaded(false);
    setHasError(false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error(`Unable to initialize the ${label} model viewer.`, error);
      setHasError(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "nexora-model-stage__canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xdce5ed, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffeadc, 3.1);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff9251, 1.8);
    rimLight.position.set(-4, 1.5, -3);
    scene.add(rimLight);

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) {
        return;
      }

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(host);

    let active = true;
    let modelGroup;
    const startTime = performance.now();
    let lastFrameTime = 0;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      modelUrl,
      ({ scene: model }) => {
        if (!active) {
          disposeModel(model);
          return;
        }

        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());
        const largestSide = Math.max(size.x, size.y, size.z);
        if (!Number.isFinite(largestSide) || largestSide <= 0) {
          console.error(`The ${label} model has invalid dimensions.`);
          disposeModel(model);
          setHasError(true);
          return;
        }

        model.position.sub(center);
        model.scale.setScalar(scale / largestSide);
        modelGroup = new THREE.Group();
        modelGroup.position.y = verticalOffset;
        modelGroup.add(model);
        scene.add(modelGroup);
        setIsLoaded(true);
        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      },
      undefined,
      (error) => {
        if (active) {
          console.error(`Unable to load the ${label} model.`, error);
          setHasError(true);
        }
      },
    );

    const renderFrame = (time) => {
      if (!prefersReducedMotion && time - lastFrameTime < 1000 / 30) {
        return;
      }
      lastFrameTime = time;

      if (modelGroup && !prefersReducedMotion) {
        const elapsed = (time - startTime) / 1000;
        modelGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.16;
        modelGroup.rotation.x = Math.sin(elapsed * 0.24) * 0.035;
        modelGroup.position.y = verticalOffset + Math.sin(elapsed * 0.8) * 0.07;
      }

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(prefersReducedMotion ? null : renderFrame);

    return () => {
      active = false;
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      if (modelGroup) {
        disposeModel(modelGroup);
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isInView, label, modelUrl, prefersReducedMotion, scale, verticalOffset]);

  return (
    <div
      className="nexora-model-stage__viewer"
      ref={sceneRef}
      role="img"
      aria-label={`${label} 3D model`}
      aria-busy={!isLoaded && !hasError}
    >
      {!isLoaded && !hasError && <span className="nexora-model-stage__loader" role="status">Loading model</span>}
      {hasError && <span className="nexora-model-stage__error" role="alert">{label} could not load</span>}
    </div>
  );
}

export default GlbModelViewer;
