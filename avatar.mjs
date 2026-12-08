import * as THREE from 'three';
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';
import { spring, stepSpring } from './spring.mjs';

// Original procedural portrait: black swept hair, silver glasses, navy crewneck.
export function initAvatar() {
  const canvas = document.querySelector('#avatarCanvas');
  const stage = document.querySelector('#avatarStage');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const abort = new AbortController();
  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: abort.signal });
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch { document.querySelector('#avatarFallback').hidden = false; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, .1, 40);
  camera.position.set(0, .12, 8.8);
  camera.lookAt(0, -.08, 0);
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, .05);
  scene.environment = environment.texture;
  scene.environmentIntensity = .65;
  room.dispose(); pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffecd9, 3.4);
  key.position.set(-3, 5, 6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -3; key.shadow.camera.right = 3;
  key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
  key.shadow.normalBias = .025;
  const fill = new THREE.DirectionalLight(0xdceaff, 1.5); fill.position.set(4, 2, 5);
  const edge = new THREE.DirectionalLight(0x8bb8ff, 3.2); edge.position.set(3, 2, -3);
  scene.add(key, fill, edge, new THREE.HemisphereLight(0xdce7ff, 0x32394b, .9));

  const model = new THREE.Group(); scene.add(model);
  const head = new THREE.Group(); head.position.y = .77; model.add(head);
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xb48767, roughness: .64, metalness: 0, sheen: .2, sheenColor: 0xf0c4a2 });
  const earSkin = new THREE.MeshStandardMaterial({ color: 0xa16f54, roughness: .75 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: .76 });
  const shirt = new THREE.MeshPhysicalMaterial({ color: 0x233e65, roughness: .88, sheen: .7, sheenColor: 0x385c88 });
  const collar = new THREE.MeshStandardMaterial({ color: 0x162940, roughness: .9 });
  const frame = new THREE.MeshStandardMaterial({ color: 0x697c8f, roughness: .3, metalness: .7 });
  const lips = new THREE.MeshStandardMaterial({ color: 0x85594a, roughness: .8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x302424, roughness: .5 });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xfff9ef, roughness: .33 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x5c3f2c, roughness: .4 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x11131b, roughness: .2 });

  function sphere(parent, position, scale, material, segments = 40) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, segments, 28), material);
    mesh.position.set(...position); mesh.scale.set(...scale);
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }
  function curve(parent, points, radius, material, segments = 30) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(path, segments, radius, 8, false), material);
    mesh.castShadow = true; parent.add(mesh); return mesh;
  }
  // Soft jaw taper and a rounded crown, rather than an unmodified sphere.
  const faceGeometry = new THREE.SphereGeometry(1, 64, 48);
  const p = faceGeometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), lower = THREE.MathUtils.smoothstep(-y, .1, .95);
    p.setXYZ(i, p.getX(i) * (.74 - lower * .045), (y < -.5 ? -.5 + (y + .5) * .65 : y) * .96, p.getZ(i) * (.63 - lower * .045));
  }
  faceGeometry.computeVertexNormals();
  const face = new THREE.Mesh(faceGeometry, skin); face.castShadow = true; face.receiveShadow = true; head.add(face);
  for (const side of [-1, 1]) {
    sphere(head, [side * .745, -.02, -.02], [.145, .24, .115], skin);
    sphere(head, [side * .79, -.02, .075], [.065, .135, .035], earSkin);
    sphere(head, [side * .065, -.1, .665], [.065, .052, .08], skin);
  }
  sphere(head, [0, .05, .63], [.085, .21, .105], skin);
  sphere(head, [0, -.085, .737], [.12, .1, .1], skin);
  sphere(head, [0, -.39, .555], [.2, .045, .028], lips);
  curve(head, [[-.22, -.35, .55], [-.1, -.39, .585], [.09, -.39, .585], [.22, -.35, .55]], .012, dark);
  // Eye pupils sit behind the physical spectacle lenses.
  const pupils = [];
  for (const side of [-1, 1]) {
    const x = side * .285;
    sphere(head, [x, .16, .57], [.21, .11, .095], white);
    const pupil = new THREE.Group(); pupil.position.set(x, .16, .658); head.add(pupil);
    sphere(pupil, [0, 0, 0], [.086, .091, .019], irisMat, 28);
    sphere(pupil, [0, 0, .017], [.047, .055, .009], pupilMat, 24);
    sphere(pupil, [-.023, .031, .025], [.017, .017, .007], white, 16);
    pupils.push(pupil);
    curve(head, [[x - .19, .18, .596], [x, .285, .62], [x + .19, .18, .596]], .018, skin);
    curve(head, [[x - .18, .405, .55], [x, .45, .575], [x + .17, .405, .55]], .035, hair);
  }
  // Sweep the hairline down at the sides and around the back.
  const vertices = [], indices = [], radial = 72, rows = 24;
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= radial; col++) {
      const phi = col / radial * Math.PI * 2;
      const front = Math.max(0, Math.sin(phi));
      const theta = row / rows * (1.9 - front * .65);
      const sweep = .16 * Math.sin(theta) * front * (.8 - .35 * Math.cos(phi));
      vertices.push(Math.sin(theta) * Math.cos(phi) * .77 - front * .035, .29 + Math.cos(theta) * .81 + sweep, Math.sin(theta) * Math.sin(phi) * .69);
    }
  }
  for (let row = 0; row < rows; row++) for (let col = 0; col < radial; col++) {
    const a = row * (radial + 1) + col, b = a + radial + 1;
    indices.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const hairGeometry = new THREE.BufferGeometry();
  hairGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  hairGeometry.setIndex(indices); hairGeometry.computeVertexNormals();
  const cap = new THREE.Mesh(hairGeometry, hair); cap.castShadow = true; head.add(cap);
  // Continuous rounded spectacle frames and a small bridge.
  function roundedRect(w, h, r, clockwise = false) {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2); shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r); shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2); shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r); shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    if (clockwise) return new THREE.Path(shape.getPoints(32).reverse());
    return shape;
  }
  const glasses = new THREE.Group(); glasses.position.set(0, .16, .733); head.add(glasses);
  const lensMaterial = new THREE.MeshPhysicalMaterial({ color: 0xc9e5ff, transparent: true, opacity: .085, roughness: .08, side: THREE.DoubleSide, depthWrite: false });
  for (const side of [-1, 1]) {
    const shape = roundedRect(.57, .39, .095);
    shape.holes.push(roundedRect(.525, .345, .075, true));
    const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: .028, bevelEnabled: false, curveSegments: 12 }), frame);
    rim.position.x = side * .307; glasses.add(rim);
    const glass = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(.525, .345, .075), 12), lensMaterial);
    glass.position.set(side * .307, 0, .018); glasses.add(glass);
    curve(head, [[side * .59, .19, .74], [side * .73, .18, .5], [side * .77, .12, .02]], .014, frame);
  }
  curve(glasses, [[-.035, .035, .02], [0, .07, .03], [.035, .035, .02]], .014, frame);
  // Crewneck torso with shaped shoulders and separate sleeves.
  sphere(model, [0, -.32, -.035], [.285, .43, .26], skin);
  const torsoProfile = [[1.25,-2.85],[1.36,-2.5],[1.36,-1.7],[1.27,-1.12],[1.03,-.7],[.63,-.46],[.36,-.43]];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile.map(p=>new THREE.Vector2(...p)), 64), shirt);
  torso.scale.z = .51; torso.castShadow = true; torso.receiveShadow = true; model.add(torso);
  for (const side of [-1, 1]) {
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(.35, 1.35, 12, 32), shirt);
    sleeve.position.set(side * 1.15, -1.65, -.01); sleeve.rotation.z = side * .22;
    sleeve.castShadow = true; sleeve.receiveShadow = true; model.add(sleeve);
  }
  const neckBand = new THREE.Mesh(new THREE.TorusGeometry(.365, .047, 12, 56), collar);
  neckBand.rotation.x = Math.PI / 2; neckBand.position.y = -.43; neckBand.scale.y = .78; model.add(neckBand);

  const yaw = spring(-.16), pitch = spring(.04), scale = spring(.96);
  let scrollTurn = 0;
  let targetYaw = 0, targetPitch = 0, active = false, inView = true, disposed = false, contextLost = false, last = 0;
  function pose(dt) {
    if (reduced.matches) {
      yaw.value = targetYaw; pitch.value = targetPitch; scale.value = 1;
      yaw.velocity = pitch.velocity = scale.velocity = 0;
    } else { stepSpring(yaw,targetYaw,dt,10); stepSpring(pitch,targetPitch,dt,10); stepSpring(scale,1,dt,7); }
    model.rotation.y = yaw.value * .3 + scrollTurn;
    head.rotation.set(pitch.value, yaw.value * .55, -.015);
    pupils.forEach((p, i) => { p.position.x = (i === 0 ? -.285 : .285) + yaw.value * .055; p.position.y = .16 - pitch.value * .055; });
    model.scale.setScalar(scale.value);
  }
  function render(time) {
    const dt = Math.min(Math.max((time-last)/1000,0),1/30); last=time;
    pose(dt); renderer.render(scene,camera);
    const moving = [[yaw,targetYaw],[pitch,targetPitch],[scale,1]].some(([s,t])=>Math.abs(s.value-t)>.0001||Math.abs(s.velocity)>.0001);
    if (!moving || !inView || document.hidden) { renderer.setAnimationLoop(null); active=false; }
  }
  function wake() {
    if (active||disposed||contextLost||!inView||document.hidden) return;
    active=true; last=performance.now(); renderer.setAnimationLoop(render);
  }
  function resize() {
    const width=stage.clientWidth, height=stage.clientHeight; if (!width||!height) return;
    renderer.setSize(width,height,false); camera.aspect=width/height;
    camera.position.z = width/height < .72 ? 9.8 : 8.8;
    camera.updateProjectionMatrix(); wake();
  }
  const resizeObserver=new ResizeObserver(resize); resizeObserver.observe(stage);
  const intersection=new IntersectionObserver(entries=>{ inView=entries[0].isIntersecting; if(inView)wake();else{renderer.setAnimationLoop(null);active=false;} });
  intersection.observe(stage);
  listen(stage,'pointermove',e=>{
    if(!fine.matches||reduced.matches)return;
    const r=stage.getBoundingClientRect(); targetYaw=THREE.MathUtils.clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*.7;
    targetPitch=THREE.MathUtils.clamp((e.clientY-r.top)/r.height-.35,-.3,.5)*.35; wake();
  });
  listen(stage,'pointerleave',()=>{targetYaw=0;targetPitch=0;wake();});
  listen(canvas,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return; e.preventDefault();
    targetYaw=e.key==='Home'?0:THREE.MathUtils.clamp(targetYaw+(e.key==='ArrowRight'?.2:-.2),-.7,.7);
    yaw.value=targetYaw; yaw.velocity=0; pose(0); renderer.render(scene,camera);
  });
  listen(document,'visibilitychange',()=>{if(document.hidden){renderer.setAnimationLoop(null);active=false;}else wake();});
  listen(reduced,'change',wake);
  const updateTheme=()=>{
    const darkTheme=document.documentElement.dataset.theme==='dark';
    const accent=getComputedStyle(document.documentElement).getPropertyValue('--scene-accent').trim()||'#a6c5ff';
    edge.color.set(accent); scene.environmentIntensity=darkTheme?.7:.85;
    shirt.color.set(darkTheme?0x162842:0x21334d); wake();
  };
  const themeObserver=new MutationObserver(updateTheme);themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-accent']});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();contextLost=true;renderer.setAnimationLoop(null);active=false;canvas.hidden=true;document.querySelector('#avatarFallback').hidden=false;});
  listen(window,'pagehide',e=>{
    if(e.persisted)return;disposed=true;abort.abort();renderer.setAnimationLoop(null);
    resizeObserver.disconnect();intersection.disconnect();themeObserver.disconnect();
    const geometries=new Set(),materials=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material);});
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());environment.dispose();renderer.dispose();
  });
  resize(); updateTheme(); pose(0); renderer.render(scene,camera);
  canvas.hidden=false;document.querySelector('#avatarFallback').hidden=true;stage.dataset.ready='true';wake();
  return { setScrollProgress(progress) { scrollTurn = reduced.matches ? 0 : progress * .55; wake(); } };
}
