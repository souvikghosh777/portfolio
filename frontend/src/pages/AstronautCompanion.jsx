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

function FloatingModelScene({ isEnabled, isWideScreen, label, caption, modelUrl, scale }) {
  const itemRef = useRef(null);
  const sceneHostRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isInView = useInView(itemRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const host = sceneHostRef.current;
    if (!host || !isEnabled || !isWideScreen || !isInView) {
      return undefined;
    }

    setIsLoaded(false);
    setHasError(false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error(`Unable to initialize the ${label} scene.`, error);
      setHasError(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "astronaut-companion__canvas";
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xc8d7e8, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffeadc, 3.2);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff9251, 1.7);
    rimLight.position.set(-4, 1.5, -3);
    scene.add(rimLight);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (event) => {
      pointer.targetY = ((event.clientX / window.innerWidth) * 2 - 1) * 0.14;
      pointer.targetX = ((event.clientY / window.innerHeight) * 2 - 1) * -0.08;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) {
        return;
      }

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(host);

    let active = true;
    let modelGroup;
    const startTime = performance.now();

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
        model.position.sub(center);
        model.scale.setScalar(scale / largestSide);

        modelGroup = new THREE.Group();
        modelGroup.add(model);
        scene.add(modelGroup);
        setIsLoaded(true);
        if (prefersReducedMotion) {
          renderFrame();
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

    const renderFrame = () => {
      if (modelGroup && !prefersReducedMotion) {
        const elapsed = (performance.now() - startTime) / 1000;
        pointer.x += (pointer.targetX - pointer.x) * 0.025;
        pointer.y += (pointer.targetY - pointer.y) * 0.025;
        modelGroup.position.y = Math.sin(elapsed * 0.8) * 0.12;
        modelGroup.rotation.x = pointer.x;
        modelGroup.rotation.y = pointer.y;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      renderer.setAnimationLoop(renderFrame);
    }

    return () => {
      active = false;
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      if (modelGroup) {
        disposeModel(modelGroup);
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isEnabled, isInView, isWideScreen, label, modelUrl, prefersReducedMotion, scale]);

  return (
    <section
      className={`astronaut-companion__item${isEnabled ? "" : " astronaut-companion__item--pending"}`}
      ref={itemRef}
      role="group"
      aria-label={label}
      aria-hidden={!isEnabled}
    >
      <div className="astronaut-companion__orbit" />
      {isInView && !isLoaded && !hasError && <span className="astronaut-companion__loader" />}
      {hasError && <span className="astronaut-companion__error" role="status">{label} could not load</span>}
      <div className="astronaut-companion__scene" ref={sceneHostRef} />
      <div className="astronaut-companion__caption">
        <span>FLOATING 3D MODEL</span>
        <strong>{caption}</strong>
      </div>
    </section>
  );
}

function AstronautCompanion() {
  const [isWideScreen, setIsWideScreen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1100px)");
    const updateScreenSize = () => setIsWideScreen(mediaQuery.matches);

    updateScreenSize();
    mediaQuery.addEventListener("change", updateScreenSize);
    return () => mediaQuery.removeEventListener("change", updateScreenSize);
  }, []);

  useEffect(() => {
    const scrollContainer = document.querySelector(".home");
    if (!scrollContainer) {
      return undefined;
    }

    const revealOnScroll = () => {
      if (scrollContainer.scrollTop > 120) {
        setHasScrolled(true);
      }
    };

    scrollContainer.addEventListener("scroll", revealOnScroll, { passive: true });
    revealOnScroll();
    return () => scrollContainer.removeEventListener("scroll", revealOnScroll);
  }, []);

  return (
    <aside className="astronaut-companion" aria-label="Floating 3D models">
      <FloatingModelScene
        isEnabled
        isWideScreen={isWideScreen}
        label="Astronaut"
        caption="ENGINEERING IN ORBIT"
        modelUrl="/models/astronaut.glb"
        scale={2.7}
      />
      <FloatingModelScene
        isEnabled={hasScrolled}
        isWideScreen={isWideScreen}
        label="Tiny Planet Friends"
        caption="TINY PLANET FRIENDS"
        modelUrl="/models/tiny-planet-friends.glb"
        scale={2.7}
      />
    </aside>
  );
}

export default AstronautCompanion;
