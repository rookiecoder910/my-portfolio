import * as THREE from 'three';
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';
import { stepSpring, spring } from './spring.mjs';

const projects = {
  habibti: { name: 'Habibti', category: 'MOBILE EXPERIENCE', headline: ['People.', 'Connected.'], stack: 'React Native + TypeScript', service: 'AWS / Cloudinary', data: 'Profiles / matching / media', summary: 'Client application · React Native + AWS', link: '#habibtiTitle', logo: './assets/logos/habibti.png' },
  neuroscan: { name: 'NeuroScan', category: 'ON-DEVICE INTELLIGENCE', headline: ['Intelligence.', 'On device.'], stack: 'Kotlin + Jetpack Compose', service: 'YOLOv8 / TensorFlow Lite', data: 'MRI analysis / local inference', summary: 'On-device MRI analysis · Kotlin + TensorFlow Lite', link: '#neuroscanTitle', logo: './assets/logos/neuroscan.jpg' },
  cropsense: { name: 'CropSense', category: 'CROP DISEASE DETECTION', headline: ['Crop health.', 'Made clear.'], stack: 'Kotlin + FastAPI', service: 'FastAPI / TensorFlow CNN', data: 'PlantVillage / 38 disease classes', summary: 'Crop disease detection · Kotlin + TensorFlow', link: '#cropsenseTitle', logo: './assets/logos/cropsense.png' },
};

export function initScene() {
  const canvas = document.querySelector('#portfolioScene');
  const stage = document.querySelector('#sceneStage');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const transparentQuery = matchMedia('(prefers-reduced-transparency: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const abort = new AbortController();
  const listen = (target, type, callback, options = {}) => target.addEventListener(type, callback, { ...options, signal: abort.signal });
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
  camera.position.set(0, 0, 9.5);
  const environmentScene = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const environment = generator.fromScene(environmentScene, .04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 1.4;
  environmentScene.dispose();
  generator.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 3.5);
  key.position.set(3, 5, 7);
  const rim = new THREE.DirectionalLight(0x91baff, 3);
  rim.position.set(-5, 2, -1);
  scene.add(key, rim, new THREE.AmbientLight(0xffffff, .6));

  const sculpture = new THREE.Group();
  scene.add(sculpture);
  const device = new THREE.Group();
  sculpture.add(device);
  const titanium = new THREE.MeshStandardMaterial({ color: 0xc6cbd2, metalness: 1, roughness: .22 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x11151d, metalness: .65, roughness: .25 });
  const black = new THREE.MeshStandardMaterial({ color: 0x040507, roughness: .16, metalness: .25 });

  function outline(width, height, radius) {
    const x = -width / 2, y = -height / 2;
    const shape = new THREE.Shape();
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);
    return shape;
  }
  function slab(width, height, depth, radius, material) {
    const geometry = new THREE.ExtrudeGeometry(outline(width, height, radius), { depth, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .025, bevelThickness: .025, curveSegments: 14 });
    geometry.translate(0, 0, -depth / 2);
    return new THREE.Mesh(geometry, material);
  }
  const chassis = slab(2.28, 4.6, .18, .31, titanium);
  const back = slab(2.17, 4.49, .025, .28, graphite);
  back.position.z = -.12;
  device.add(chassis, back);

  const textureCanvases = [0, 1, 2].map(() => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 1536; return c;
  });
  const textures = textureCanvases.map(c => {
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return texture;
  });
  function face(width, height, radius, texture) {
    const geometry = new THREE.ShapeGeometry(outline(width, height, radius), 16);
    const positions = geometry.attributes.position;
    const uv = geometry.attributes.uv;
    for (let i = 0; i < positions.count; i++) uv.setXY(i, positions.getX(i) / width + .5, positions.getY(i) / height + .5);
    return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, toneMapped: false }));
  }
  const screen = face(2.12, 4.43, .27, textures[0]);
  screen.position.z = .126;
  device.add(screen);
  const island = slab(.65, .14, .02, .07, black);
  island.position.set(0, 1.98, .15);
  device.add(island);
  const lens = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), new THREE.MeshStandardMaterial({ color: 0x0d1930, metalness: .65, roughness: .12 }));
  lens.position.set(.23, 1.98, .178);
  device.add(lens);
  for (const [x, y, height] of [[-1.17, .86, .36], [-1.17, .3, .36], [1.17, .58, .62]]) {
    const button = new THREE.Mesh(new THREE.BoxGeometry(.045, height, .075), titanium);
    button.position.set(x, y, 0); device.add(button);
  }
  const sheets = [];
  for (let i = 1; i < 3; i++) {
    const glass = new THREE.MeshPhysicalMaterial({ color: i === 1 ? 0x6b83e1 : 0x8c9dc5, metalness: .2, roughness: .2, transparent: true, opacity: .32, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
    const sheet = new THREE.Group();
    sheet.add(slab(2.24, 4.55, .025, .28, glass));
    const label = face(2.2, 4.5, .27, textures[i]);
    label.material.transparent = true;
    label.material.depthWrite = false;
    label.position.z = .045;
    sheet.add(label);
    sculpture.add(sheet);
    sheets.push(sheet);
  }

  let selected = 'habibti', dark = true;
  const projectButtons = [...document.querySelectorAll('[data-project]')];
  const deviceButton = document.querySelector('#deviceView');
  const layersButton = document.querySelector('#layersView');
  const yaw = spring(-.8), pitch = spring(.14), expansion = spring(.12), arrival = spring(.83);
  let targetYaw = -.38, targetPitch = .08, targetExpansion = 1;
  let inView = true, running = false, dragging = null, disposed = false, contextLost = false;
  let lastFrame = 0;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const logos = {};
  for (const [id, project] of Object.entries(projects)) {
    const image = new Image();
    logos[id] = image;
    listen(image, 'load', () => { if (selected === id && !disposed) drawTextures(); });
    listen(image, 'error', () => console.warn(`Could not load ${project.name} logo.`));
    image.src = new URL(project.logo, import.meta.url).href;
  }

  function drawTextures() {
    const project = projects[selected];
    dark = document.documentElement.dataset.theme === 'dark';
    const ink = dark ? '#f0f2f7' : '#202434';
    const muted = dark ? '#a0a9bd' : '#5c6375';
    const background = dark ? '#121923' : '#f6f8fc';
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--scene-accent').trim() || '#94b9ff';
    textureCanvases.forEach((c, index) => {
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      if (index === 0) {
        ctx.fillStyle = background; ctx.fillRect(0, 0, 768, 1536);
        ctx.fillStyle = muted; ctx.font = '500 26px system-ui'; ctx.fillText('MANAS KUMAR', 64, 155);
        ctx.fillStyle = ink; ctx.font = '600 91px system-ui';
        ctx.fillText(project.headline[0], 62, 305); ctx.fillText(project.headline[1], 62, 410);
        // Brand assets are sourced from each application's GitHub repository.
        ctx.save();
        ctx.beginPath(); ctx.roundRect(64, 485, 640, 565, 30); ctx.clip();
        ctx.fillStyle = selected === 'neuroscan' ? '#020b15' : '#ffffff';
        ctx.fillRect(64, 485, 640, 565);
        const logo = logos[selected];
        if (logo.complete && logo.naturalWidth) {
          const scale = Math.min(565 / logo.naturalWidth, 565 / logo.naturalHeight);
          const width = logo.naturalWidth * scale, height = logo.naturalHeight * scale;
          ctx.drawImage(logo, 384 - width / 2, 767.5 - height / 2, width, height);
        } else {
          ctx.fillStyle = selected === 'neuroscan' ? '#a6c5ff' : '#30184f';
          ctx.font = '700 62px system-ui'; ctx.textAlign = 'center';
          ctx.fillText(project.name, 384, 790);
        }
        ctx.restore();
        ctx.fillStyle = ink; ctx.font = '600 50px system-ui'; ctx.fillText(project.name, 64, 1160);
        ctx.fillStyle = muted; ctx.font = '400 27px system-ui'; ctx.fillText(project.stack, 64, 1220);
        ctx.strokeStyle = dark ? '#364052' : '#c8cfdb'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(64, 1290); ctx.lineTo(704, 1290); ctx.stroke();
        ctx.fillStyle = muted; ctx.font = '500 22px system-ui'; ctx.fillText('SOFTWARE ARCHITECTURE STUDY', 64, 1350);
        ctx.fillStyle = ink; ctx.beginPath(); ctx.roundRect(270, 1470, 228, 9, 5); ctx.fill();
      } else {
        ctx.fillStyle = dark ? 'rgba(24,38,67,.78)' : 'rgba(221,232,252,.9)';
        ctx.beginPath(); ctx.roundRect(0, 0, 768, 1536, 80); ctx.fill();
        ctx.strokeStyle = dark ? '#758bb8' : '#5b73a1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(12, 12, 744, 1512, 70); ctx.stroke();
        ctx.fillStyle = dark ? '#c6d6f7' : '#2d426d'; ctx.font = '500 27px system-ui';
        ctx.fillText(index === 1 ? 'SERVICE LAYER' : 'DATA LAYER', 60, 150);
        ctx.font = '600 67px system-ui'; ctx.fillText(index === 1 ? 'Connected.' : 'Considered.', 60, 280);
        ctx.font = '400 27px system-ui';
        const content = index === 1 ? project.service : project.data;
        content.split(' / ').forEach((line, n) => ctx.fillText(line, 60, 400 + n * 62));
        for (let n = 0; n < 3; n++) {
          ctx.strokeStyle = dark ? '#63779e' : '#8097bd';
          ctx.beginPath(); ctx.roundRect(60, 745 + n * 150, 648, 100, 14); ctx.stroke();
          ctx.fillStyle = dark ? '#b4c8ee' : '#455e89'; ctx.font = '400 24px system-ui';
          ctx.fillText((index === 1 ? ['Authentication', 'Integration', 'Delivery'] : ['Access', 'Storage', 'Integrity'])[n], 92, 806 + n * 150);
        }
        ctx.font = '400 24px system-ui'; ctx.fillText('Behind every interaction.', 60, 1400);
      }
      textures[index].needsUpdate = true;
    });
    scene.environmentIntensity = dark ? 1.6 : 1.05;
    rim.color.set(accent);
    sheets.forEach(s => { s.children[0].material.opacity = transparentQuery.matches ? .95 : (dark ? .38 : .5); });
    wake();
  }

  function updateObjects(dt, snap = false) {
    if (snap) {
      for (const [state, target] of [[yaw, targetYaw], [pitch, targetPitch], [expansion, targetExpansion], [arrival, 1]]) { state.value = target; state.velocity = 0; }
    } else {
      stepSpring(yaw, targetYaw, dt); stepSpring(pitch, targetPitch, dt);
      stepSpring(expansion, targetExpansion, dt, 10); stepSpring(arrival, 1, dt, 7);
    }
    sculpture.rotation.set(pitch.value, yaw.value, -.12);
    sculpture.position.x = .25;
    sculpture.position.y = 0;
    sculpture.scale.setScalar(arrival.value * .96);
    const e = expansion.value;
    device.position.set(e * .32, 0, e * .44);
    sheets.forEach((sheet, i) => {
      sheet.position.set(-e * (i + 1) * 1.15, e * (i + 1) * .16, -.3 - e * (i + 1) * .5);
      sheet.rotation.y = -e * .07 * (i + 1);
    });
  }
  function render(time) {
    if (disposed) return;
    const dt = Math.min(Math.max((time - lastFrame) / 1000, 0), 1 / 30);
    lastFrame = time;
    updateObjects(dt, motionQuery.matches);
    renderer.render(scene, camera);
    const unsettled = [[yaw, targetYaw], [pitch, targetPitch], [expansion, targetExpansion], [arrival, 1]]
      .some(([state, target]) => Math.abs(state.velocity) > .0001 || Math.abs(state.value - target) > .0001);
    if ((!inView || document.hidden) || !unsettled) {
      renderer.setAnimationLoop(null); running = false;
    }
  }
  function wake() {
    if (disposed || contextLost || running || !inView || document.hidden) return;
    lastFrame = performance.now(); running = true; renderer.setAnimationLoop(render);
  }
  function resize() {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = width < 400 ? 10 : 9.5;
    camera.updateProjectionMatrix(); wake();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  const intersection = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    if (inView) wake(); else { renderer.setAnimationLoop(null); running = false; }
  }, { rootMargin: '40px' });
  intersection.observe(stage);

  for (const button of projectButtons) listen(button, 'click', () => {
    selected = button.dataset.project;
    projectButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelector('#sceneProjectSummary').textContent = projects[selected].summary;
    document.querySelector('#sceneProjectLink').href = projects[selected].link;
    drawTextures();
  });
  function setView(layers) {
    targetExpansion = layers ? 1 : .12;
    deviceButton.setAttribute('aria-pressed', String(!layers)); layersButton.setAttribute('aria-pressed', String(layers));
    wake();
  }
  listen(deviceButton, 'click', () => setView(false));
  listen(layersButton, 'click', () => setView(true));
  function reset() { targetYaw = -.38; targetPitch = .08; wake(); }
  listen(document.querySelector('#resetScene'), 'click', reset);
  listen(canvas, 'keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') reset();
    else targetYaw = THREE.MathUtils.clamp(targetYaw + (event.key === 'ArrowRight' ? .16 : -.16), -1.1, .55);
    updateObjects(0, true); renderer.render(scene, camera);
  });
  listen(canvas, 'pointerdown', event => {
    if (event.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.intersectObjects([device, ...sheets], true).length) return;
    dragging = { id: event.pointerId, startX: event.clientX, startYaw: yaw.value, lastX: event.clientX, lastTime: event.timeStamp, speed: 0, moved: false };
    canvas.setPointerCapture(event.pointerId); canvas.classList.add('is-dragging');
    yaw.velocity = 0; wake();
  });
  listen(canvas, 'pointermove', event => {
    if (dragging && event.pointerId === dragging.id) {
      const distance = event.clientX - dragging.startX;
      if (!dragging.moved && Math.abs(distance) < 7) return;
      dragging.moved = true;
      const dt = Math.max((event.timeStamp - dragging.lastTime) / 1000, .008);
      dragging.speed = THREE.MathUtils.clamp((event.clientX - dragging.lastX) * .006 / dt, -2.5, 2.5);
      targetYaw = THREE.MathUtils.clamp(dragging.startYaw + distance * .006, -1.1, .55);
      yaw.value = targetYaw; yaw.velocity = 0;
      dragging.lastX = event.clientX; dragging.lastTime = event.timeStamp;
      wake();
    } else if (!dragging && finePointer.matches && !motionQuery.matches) {
      const rect = canvas.getBoundingClientRect();
      targetPitch = .08 + ((event.clientY - rect.top) / rect.height - .5) * .12;
      wake();
    }
  });
  function release(event) {
    if (!dragging || event.pointerId !== dragging.id) return;
    if (dragging.moved && event.type === 'pointerup' && event.timeStamp - dragging.lastTime < 100 && !motionQuery.matches) {
      yaw.velocity = dragging.speed;
      targetYaw = THREE.MathUtils.clamp(yaw.value + dragging.speed * .12, -1.1, .55);
    }
    dragging = null; canvas.classList.remove('is-dragging');
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    wake();
  }
  listen(canvas, 'pointerup', release); listen(canvas, 'pointercancel', release); listen(canvas, 'lostpointercapture', release);
  listen(canvas, 'pointerleave', () => { if (!dragging) { targetPitch = .08; wake(); } });
  listen(document, 'visibilitychange', () => {
    if (document.hidden) { renderer.setAnimationLoop(null); running = false; } else wake();
  });
  listen(motionQuery, 'change', wake);
  listen(transparentQuery, 'change', drawTextures);
  const themeObserver = new MutationObserver(drawTextures);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-accent'] });
  listen(canvas, 'webglcontextlost', event => {
    event.preventDefault(); renderer.setAnimationLoop(null); running = false; contextLost = true;
    canvas.hidden = true; document.querySelector('#sceneFallback').hidden = false;
    document.querySelector('#sceneToolbar').hidden = true;
    document.querySelector('#projectSelector').hidden = true;
  });
  listen(canvas, 'webglcontextrestored', () => location.reload());
  listen(window, 'pagehide', event => {
    if (event.persisted) return;
    disposed = true; renderer.setAnimationLoop(null); abort.abort();
    resizeObserver.disconnect(); intersection.disconnect(); themeObserver.disconnect();
    const geometries = new Set(), materials = new Set();
    scene.traverse(object => { if (object.geometry) geometries.add(object.geometry); if (object.material) materials.add(object.material); });
    geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose());
    textures.forEach(t => t.dispose()); environment.dispose(); renderer.dispose();
  });

  drawTextures(); resize(); updateObjects(0, motionQuery.matches); renderer.render(scene, camera);
  canvas.hidden = false; document.querySelector('#sceneFallback').hidden = true;
  document.querySelector('#sceneToolbar').hidden = false; document.querySelector('#projectSelector').hidden = false;
  deviceButton.setAttribute('aria-pressed', 'false');
  layersButton.setAttribute('aria-pressed', 'true');
  stage.dataset.ready = 'true';
  wake();
}
