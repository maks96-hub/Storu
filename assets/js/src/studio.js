/* STORU Maison — 3D studio (bundled with esbuild, loaded on demand). */
import {
  WebGLRenderer, Scene, PMREMGenerator, PerspectiveCamera, Vector3, DirectionalLight, HemisphereLight,
  Mesh, CircleGeometry, ShadowMaterial, Box3, TextureLoader, sRGBEncoding, ACESFilmicToneMapping, PCFSoftShadowMap, TOUCH
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const THREE = { WebGLRenderer, Scene, PMREMGenerator, PerspectiveCamera, Vector3, DirectionalLight, HemisphereLight,
  Mesh, CircleGeometry, ShadowMaterial, Box3, TextureLoader, sRGBEncoding, ACESFilmicToneMapping, PCFSoftShadowMap, TOUCH,
  GLTFLoader, OrbitControls, RoomEnvironment };

window.StoruStudio = function ({ $, $$, reduce, stage, canvas, model }) {
  initStudio();
  function initStudio() {
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    const mobile = matchMedia('(max-width: 900px)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    let dirty = true;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 100);
    const HOME = new THREE.Vector3(2.1, 1.0, 2.75);
    camera.position.set(6, 3.2, 7);

    const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
    key.position.set(3, 5, 3); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -0.0005;
    Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 15 });
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc3a36b, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x1a1712, .35));

    const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.ShadowMaterial({ opacity: .32 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

    const controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.dampingFactor = .06;
    controls.enablePan = false; controls.minDistance = 2.2; controls.maxDistance = 7;
    controls.minPolarAngle = .35; controls.maxPolarAngle = Math.PI / 2.08;
    controls.autoRotate = !reduce; controls.autoRotateSpeed = 1.1;
    controls.target.set(0, .42, 0);
    controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

    let fly = reduce ? 1 : 0;
    const startPos = camera.position.clone();
    const hint = $('#stageHint');
    controls.addEventListener('start', () => { hint.classList.add('gone'); fly = 1; });

    const autoBtn = $('#autoBtn');
    autoBtn.addEventListener('click', () => { controls.autoRotate = !controls.autoRotate; autoBtn.setAttribute('aria-pressed', controls.autoRotate); });
    $('#resetBtn').addEventListener('click', () => { startPos.copy(camera.position); fly = 0; });

    let variantMeshes = [], parser = null, variantNames = [];
    const loading = $('#stageLoading');
    // Load textures through plain <img> elements (works under strict page security
    // policies where fetch()/blob: URLs for images may be blocked).
    const gltfLoader = new THREE.GLTFLoader();
    gltfLoader.register(p => {
      p.textureLoader = new THREE.TextureLoader(p.options.manager);
      p.textureLoader.setCrossOrigin(p.options.crossOrigin);
      return { name: 'storu_img_textures' };
    });
    const fail = err => { console.error(err); $('#stageLoading span').textContent = 'Could not load the 3D model'; };
    const onLoad = gltf => {
      const model = gltf.scene;
      parser = gltf.parser;
      const ext = parser.json.extensions && parser.json.extensions.KHR_materials_variants;
      variantNames = ext ? ext.variants.map(v => v.name) : [];
      model.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = true; o.receiveShadow = true;
        const ve = o.userData.gltfExtensions && o.userData.gltfExtensions.KHR_materials_variants;
        if (ve) variantMeshes.push({ mesh: o, mappings: ve.mappings });
      });
      model.traverse(o => { if (o.isLight) o.intensity *= .6; });
      const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
      const s = 2.2 / Math.max(size.x, size.z);
      model.scale.setScalar(s);
      model.position.set(-center.x * s, -box.min.y * s, -center.z * s);
      scene.add(model); dirty = true;
      controls.target.set(0, size.y * s * .45, 0);
      setVariant($('#swatches [aria-checked="true"]').dataset.variant);
      loading.classList.add('done');
      setTimeout(() => hint.classList.add('gone'), 7000);
    };
    const base = model.slice(0, model.lastIndexOf('/') + 1);
    if (window.STORU_SOFA_B64) {
      // Geometry embedded in this script: no network request needed.
      try {
        const bin = atob(window.STORU_SOFA_B64), buf = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        gltfLoader.parse(buf.buffer, base, onLoad, fail);
      } catch (e) { fail(e); }
    } else {
      gltfLoader.load(model, onLoad, xhr => { if (xhr.total) loading.style.setProperty('--p', (xhr.loaded / xhr.total * 100) + '%'); }, fail);
    }

    function setVariant(name) {
      const idx = variantNames.indexOf(name);
      if (idx < 0 || !parser) return;
      variantMeshes.forEach(({ mesh, mappings }) => {
        const m = mappings.find(mp => mp.variants.includes(idx));
        if (m) parser.getDependency('material', m.material).then(mat => { mesh.material = mat; mat.needsUpdate = true; dirty = true; });
      });
    }
    $('#swatches').addEventListener('click', e => {
      const b = e.target.closest('[data-variant]'); if (!b) return;
      $$('#swatches button').forEach(x => x.setAttribute('aria-checked', x === b));
      $('#variantName').textContent = b.dataset.variant;
      setVariant(b.dataset.variant);
      stage.animate?.([{ filter: 'brightness(1.25)' }, { filter: 'brightness(1)' }], { duration: 600, easing: 'ease-out' });
    });

    function resize() {
      const w = stage.clientWidth, h = stage.clientHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w / h < 1 ? 42 : 32; camera.updateProjectionMatrix(); dirty = true;
    }
    new ResizeObserver(resize).observe(stage); resize();

    let visible = true;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
    (function render() {
      requestAnimationFrame(render);
      if (!visible) return;
      if (fly < 1) {
        fly = Math.min(1, fly + .012); dirty = true;
        const e = 1 - Math.pow(1 - fly, 3);
        camera.position.lerpVectors(startPos, HOME, e);
      }
      const moved = controls.update();
      if (moved || dirty || fly < 1) { renderer.render(scene, camera); dirty = false; }
    })();
  }
};
