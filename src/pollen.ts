import * as THREE from 'three';

const pores = [0.46, 0.46 + Math.PI * 2 / 3, 0.46 - Math.PI * 2 / 3]
  .map((angle) => new THREE.Vector3(Math.sin(angle), 0, Math.cos(angle)));

function relief(x: number, y: number, z: number) {
  const swell = 0.025 * Math.sin(x * 5 + z * 3) * Math.cos(y * 6 - z * 4);
  const wrinkles = Math.sin(37 * x + 5 * Math.sin(13 * z)) * Math.cos(41 * y + 4 * Math.sin(11 * x));
  let radius = 1 + swell + 0.013 * wrinkles + 0.010 * Math.sin(x * 65 + y * 18) * Math.sin(z * 70 - x * 14);
  for (const pore of pores) {
    const distance = Math.sqrt(Math.max(0, 2 * (1 - (x * pore.x + y * pore.y + z * pore.z))));
    const rim = (distance - 0.161) / 0.046;
    radius += 0.062 * Math.exp(-rim * rim) - 0.102 * Math.exp(-Math.pow(distance / 0.105, 4));
  }
  return radius;
}

function grainGeometry(compact: boolean) {
  const geometry = new THREE.SphereGeometry(1, compact ? 144 : 192, compact ? 104 : 128);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    const radius = relief(x, y, z);
    positions.setXYZ(i, radius * x, radius * y * 0.90, radius * z * 0.98);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function grainMaterial() {
  const material = new THREE.MeshStandardMaterial({ color: '#b5a651', roughness: 0.86, metalness: 0.08 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.poreDirs = { value: pores };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 grainPoint;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ngrainPoint = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 grainPoint;
        uniform vec3 poreDirs[3];
        float grainHash(vec3 v) {
          v = fract(v * 0.3183099 + 0.1) * 17.0;
          return fract(v.x * v.y * v.z * (v.x + v.y + v.z));
        }
        float grainNoise(vec3 v) {
          vec3 b = floor(v), f = fract(v);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(grainHash(b), grainHash(b+vec3(1,0,0)),f.x),mix(grainHash(b+vec3(0,1,0)),grainHash(b+vec3(1,1,0)),f.x),f.y),mix(mix(grainHash(b+vec3(0,0,1)),grainHash(b+vec3(1,0,1)),f.x),mix(grainHash(b+vec3(0,1,1)),grainHash(b+vec3(1,1,1)),f.x),f.y),f.z);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 p = grainPoint;
        vec3 dir = normalize(p * vec3(1.0,1.11,1.02));
        float pigmentation = grainNoise(p * 8.0) * 0.35 + grainNoise(p * 34.0) * 0.26;
        float bumps = grainNoise(p * 128.0);
        float dust = grainNoise(p * 233.0);
        float rim = 0.0, well = 0.0;
        for (int i=0; i<3; i++) {
          float d = distance(poreDirs[i], dir);
          rim = max(rim, (1.0 - smoothstep(0.158,0.223,d)) * smoothstep(0.09,0.148,d));
          well = max(well, 1.0 - smoothstep(0.058,0.139,d));
        }
        diffuseColor.rgb *= 0.48 + pigmentation + 0.42 * bumps + 0.20 * dust + 0.29 * rim;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.12,0.16,0.08), 0.82 * well);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float tiny = grainNoise(grainPoint * 130.0) + 0.32 * grainNoise(grainPoint * 230.0);
        normal = normalize(normal + vec3(dFdx(tiny), dFdy(tiny), 0.0) * 0.77);`);
  };
  return material;
}

interface PendingGesture {
  pointerId: number | null;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
}

export function mountPollen(host: HTMLElement, gesture: PendingGesture) {
  const still = new URLSearchParams(location.search).has('pollen-still');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if ((!still && preference.matches) || new URLSearchParams(location.search).has('no-webgl')) return false;

  let renderer: THREE.WebGLRenderer;
  try {
    const canvas = document.createElement('canvas');
    const attributes: WebGLContextAttributes = { alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: still };
    const context = canvas.getContext('webgl2', attributes);
    if (!context) return false;
    renderer = new THREE.WebGLRenderer({ canvas, context, ...attributes });
  } catch {
    return false;
  }
  const compact = !still && matchMedia('(pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.5));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.27;
  renderer.debug.onShaderError = () => { shaderReady = false; };
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 70);
  const grain = new THREE.Mesh(grainGeometry(compact), grainMaterial());
  scene.add(grain, new THREE.HemisphereLight('#d9e8ab', '#383821', 0.48));
  const key = new THREE.DirectionalLight('#fff0b4', 3.3);
  key.position.set(-2.2, 1.8, 2);
  const edge = new THREE.DirectionalLight('#cdef91', 1.5);
  edge.position.set(1.8, -0.75, -1.7);
  const bounce = new THREE.DirectionalLight('#df9b48', 0.54);
  bounce.position.set(1.5, -2, 0.75);
  scene.add(key, edge, bounce);

  let width = 1;
  let height = 1;
  let progress = Number(host.closest<HTMLElement>('.hero')?.style.getPropertyValue('--hero-progress')) || 0;
  let targetX = -0.26 + gesture.offsetY * 0.009;
  let targetY = -0.14 + gesture.offsetX * 0.010;
  let dragging = gesture.pointerId !== null;
  let lastX = gesture.x;
  let lastY = gesture.y;
  let visible = true;
  let frame = 0;
  let lastTime = 0;
  let shaderReady = true;
  let compiled = false;
  grain.rotation.set(targetX, targetY, -0.38);

  function draw(time: number) {
    frame = 0;
    if (!compiled || ((!visible || document.hidden || preference.matches) && !still)) return;
    const delta = Math.min((time - (lastTime || time)) / 1000, 0.04);
    lastTime = time;
    const ease = 1 - Math.exp(-9 * delta);
    grain.rotation.x += (targetX - grain.rotation.x) * ease;
    grain.rotation.y += (targetY - grain.rotation.y) * ease;
    const distance = Math.max(3.65, 3.56 / Math.min(width / height, 1)) - progress * 0.78;
    camera.position.set(0, 0, distance);
    renderer.render(scene, camera);
    host.dataset.renderer = shaderReady ? 'ready' : 'unavailable';
    if (!shaderReady) return;
    if (!still && (Math.abs(targetX - grain.rotation.x) + Math.abs(targetY - grain.rotation.y) > 0.001)) requestDraw();
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const resize = new ResizeObserver(() => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestDraw();
  });
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestDraw();
  });
  observer.observe(host);
  renderer.compileAsync(scene, camera).then(() => {
    compiled = true;
    requestDraw();
  }).catch(() => {
    host.dataset.renderer = 'unavailable';
    host.removeAttribute('tabindex');
  });

  if (still) return true;
  host.tabIndex = 0;
  host.setAttribute('aria-label', 'Модель пыльцевого зерна. Поворот стрелками или перетаскиванием.');
  host.setAttribute('role', 'group');
  host.addEventListener('pollen-zoom', (event) => {
    progress = (event as CustomEvent<number>).detail;
    requestDraw();
  });
  host.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    host.setPointerCapture(event.pointerId);
  });
  host.addEventListener('pointermove', (event) => {
    if (dragging) {
      targetY += (event.clientX - lastX) * 0.010;
      targetX += (event.clientY - lastY) * 0.009;
      lastX = event.clientX;
      lastY = event.clientY;
    } else if (event.pointerType === 'mouse') {
      const bounds = host.getBoundingClientRect();
      targetY = -0.14 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.68;
      targetX = -0.26 + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.52;
    } else return;
    requestDraw();
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    host.addEventListener(event, () => { dragging = false; });
  }
  host.addEventListener('keydown', (event) => {
    const angles: Record<string, [number, number]> = {ArrowUp: [-0.19, 0], ArrowDown: [0.19, 0], ArrowLeft: [0, -0.19], ArrowRight: [0, 0.19]};
    const angle = angles[event.key];
    if (!angle) return;
    event.preventDefault();
    targetX += angle[0];
    targetY += angle[1];
    requestDraw();
  });
  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    host.dataset.renderer = 'unavailable';
    cancelAnimationFrame(frame);
    frame = 0;
  });
  renderer.domElement.addEventListener('webglcontextrestored', requestDraw);
  document.addEventListener('visibilitychange', requestDraw);
  preference.addEventListener('change', () => {
    if (preference.matches) host.dataset.renderer = 'motion-reduced';
    else requestDraw();
  });
  return true;
}
