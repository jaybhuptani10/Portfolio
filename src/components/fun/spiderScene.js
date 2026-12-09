// Three.js scene for the hero: an original glowing 3D web that tilts toward the
// cursor and ripples where web-shots land, plus a low-poly spider mascot hanging
// on a pendulum thread. Loaded lazily by Hero3D.jsx.
import * as THREE from "three";

const WEB_R = 3.6;
const SPOKES = 16;
const RINGS = 13;
const SPOKE_SEG = 26;
const RING_SUB = 5;

const PALETTE = {
  dark: { a: "#93c5fd", b: "#a855f7", web: 0.5, thread: "#e0e7ff", blending: THREE.AdditiveBlending },
  light: { a: "#1d4ed8", b: "#7c3aed", web: 0.35, thread: "#312e81", blending: THREE.NormalBlending },
};

// Deterministic pseudo-random so the web looks the same every visit
const hash = (n) => {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

function buildWeb() {
  const pos = [];
  const dew = [];
  const angles = Array.from({ length: SPOKES }, (_, i) => (i / SPOKES) * Math.PI * 2 + (hash(i) - 0.5) * 0.12);
  const lens = angles.map((_, i) => WEB_R * (0.9 + 0.1 * hash(i + 40)));
  const seg = (x1, y1, x2, y2) => pos.push(x1, y1, 0, x2, y2, 0);

  angles.forEach((a, i) => {
    for (let s = 0; s < SPOKE_SEG; s++) {
      const r1 = (lens[i] * s) / SPOKE_SEG;
      const r2 = (lens[i] * (s + 1)) / SPOKE_SEG;
      seg(Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2);
    }
  });

  for (let k = 1; k <= RINGS; k++) {
    const f = 0.1 + 0.88 * (k / RINGS);
    for (let i = 0; i < SPOKES; i++) {
      const j = (i + 1) % SPOKES;
      const p1 = [Math.cos(angles[i]) * lens[i] * f, Math.sin(angles[i]) * lens[i] * f];
      const p2 = [Math.cos(angles[j]) * lens[j] * f, Math.sin(angles[j]) * lens[j] * f];
      const c = [((p1[0] + p2[0]) / 2) * 0.9, ((p1[1] + p2[1]) / 2) * 0.9]; // sag toward centre
      let prev = p1;
      for (let s = 1; s <= RING_SUB; s++) {
        const t = s / RING_SUB;
        const x = (1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0];
        const y = (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1];
        seg(prev[0], prev[1], x, y);
        prev = [x, y];
      }
      if (hash(k * 31 + i) > 0.78) dew.push(p1[0], p1[1], 0);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(pos.length), 3));
  const dewGeo = new THREE.BufferGeometry();
  dewGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(dew), 3).setUsage(THREE.DynamicDrawUsage));

  return { geo, base: Float32Array.from(pos), dewGeo, dewBase: Float32Array.from(dew) };
}

function colorWeb(geo, base, theme) {
  const a = new THREE.Color(theme.a);
  const b = new THREE.Color(theme.b);
  const c = new THREE.Color();
  const col = geo.getAttribute("color");
  for (let i = 0; i < base.length; i += 3) {
    c.copy(a).lerp(b, Math.min(1, Math.hypot(base[i], base[i + 1]) / WEB_R));
    col.setXYZ(i / 3, c.r, c.g, c.b);
  }
  col.needsUpdate = true;
}

function limb(a, b, radius, mat) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.7, len, 6), mat);
  m.position.copy(a).lerp(b, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}

function buildSpider() {
  const root = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({
    color: "#4338ca",
    emissive: "#1e3a8a",
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.45,
    flatShading: true,
  });
  const accent = new THREE.MeshStandardMaterial({ color: "#a855f7", emissive: "#7c3aed", emissiveIntensity: 0.8, roughness: 0.3 });
  const eyes = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#bfdbfe", emissiveIntensity: 1.4, roughness: 0.15 });

  const abdomen = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), body);
  abdomen.scale.set(1, 1.2, 0.95);
  root.add(abdomen);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 32), accent);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.05;
  root.add(band);
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.21, 1), body);
  head.position.set(0, -0.46, 0.02);
  root.add(head);
  [-0.075, 0.075].forEach((x) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), eyes);
    e.position.set(x, -0.5, 0.18);
    root.add(e);
  });

  const legs = [];
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Group();
      leg.position.set(side * 0.12, -0.3 - i * 0.05, 0);
      const hip = new THREE.Vector3(0, 0, 0);
      const knee = new THREE.Vector3(side * 0.48, 0.22 - i * 0.16, 0.1);
      const foot = new THREE.Vector3(side * 0.74, -0.25 - i * 0.2, 0.18);
      leg.add(limb(hip, knee, 0.03, body), limb(knee, foot, 0.025, body));
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), accent);
      joint.position.copy(knee);
      leg.add(joint);
      leg.userData = { side, i };
      legs.push(leg);
      root.add(leg);
    }
  });

  // Invisible, generous hit area for hover/click
  const hit = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 12), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  hit.position.y = -0.2;
  root.add(hit);

  return { root, legs, hit, body, eyes };
}

export function createSpiderScene(container, { light = false, active = false, onToggle } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.3);
  key.position.set(3, 4, 6);
  scene.add(key);
  const blue = new THREE.PointLight(0x3b82f6, 18, 20);
  blue.position.set(-4, 2, 4);
  scene.add(blue);
  const violet = new THREE.PointLight(0xa855f7, 14, 20);
  violet.position.set(4, -2, 3);
  scene.add(violet);

  // --- Web
  let theme = light ? PALETTE.light : PALETTE.dark;
  const web = buildWeb();
  colorWeb(web.geo, web.base, theme);
  const webMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: theme.web, blending: theme.blending, depthWrite: false });
  const webLines = new THREE.LineSegments(web.geo, webMat);
  const dewMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.8, depthWrite: false });
  const dew = new THREE.Points(web.dewGeo, dewMat);
  const webGroup = new THREE.Group();
  webGroup.add(webLines, dew);
  scene.add(webGroup);

  // --- Spider on a thread
  const spider = buildSpider();
  spider.root.scale.setScalar(0.85);
  scene.add(spider.root);
  const threadGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const threadMat = new THREE.LineBasicMaterial({ color: theme.thread, transparent: true, opacity: 0.7 });
  const thread = new THREE.Line(threadGeo, threadMat);
  scene.add(thread);

  const anchor = new THREE.Vector3();
  let viewH = 1;
  let restL = 3;
  let hoverL = 1;
  const pend = { theta: 0.18, omega: 0, phi: 0, phiV: 0, L: 3 };

  const setActive = (on) => {
    spider.body.emissive.set(on ? "#b91c1c" : "#1e3a8a");
    spider.body.emissiveIntensity = on ? 0.6 : 0.35;
    spider.eyes.emissive.set(on ? "#fecaca" : "#bfdbfe");
  };
  setActive(active);

  const setLight = (isLight) => {
    theme = isLight ? PALETTE.light : PALETTE.dark;
    colorWeb(web.geo, web.base, theme);
    webMat.opacity = theme.web;
    webMat.blending = theme.blending;
    webMat.needsUpdate = true;
    dewMat.color.set(isLight ? "#4338ca" : "#ffffff");
    threadMat.color.set(theme.thread);
  };

  // --- Sizing
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const viewW = viewH * camera.aspect;
    anchor.set(-viewW * 0.37, viewH / 2 + 0.3, 0);
    restL = viewH * 0.4;
    hoverL = viewH * 0.16;
    // Corner web: centred near the top-right corner so it frames the hero
    // instead of sitting behind the text
    const s = Math.min(1.2, Math.max(0.75, viewW / 13));
    webGroup.scale.setScalar(s);
    webGroup.position.set(viewW / 2 - 0.6, viewH / 2 - 0.4, -1.5);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  pend.L = restL;

  // --- Input
  const pointer = { x: 0, y: 0, ndc: new THREE.Vector2(9, 9), inside: false };
  const raycaster = new THREE.Raycaster();
  let hovered = false;

  const toNdc = (cx, cy) => {
    const r = container.getBoundingClientRect();
    const inside = cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
    return { inside, v: new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1) };
  };
  const hitsSpider = (ndc) => {
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObject(spider.hit, false).length > 0;
  };

  const onMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    const { inside, v } = toNdc(e.clientX, e.clientY);
    pointer.inside = inside;
    pointer.ndc.copy(v);
    const now = inside && hitsSpider(v);
    if (now && !hovered) pend.omega += 0.6 * Math.sign(pend.theta || 1);
    hovered = now;
    document.documentElement.classList.toggle("spider-hover", hovered);
  };

  // Capture phase so clicking the spider toggles web mode without also shooting a web
  const onClickCapture = (e) => {
    const { inside, v } = toNdc(e.clientX, e.clientY);
    if (!inside || !hitsSpider(v)) return;
    e.stopPropagation();
    e.preventDefault();
    pend.omega += 1.5;
    onToggleRef.current?.();
  };

  const ripples = [];
  const plane = new THREE.Plane();
  const hitPoint = new THREE.Vector3();
  const spiderScreen = new THREE.Vector3();
  const onShot = (e) => {
    const { x, y } = e.detail || {};
    const { inside, v } = toNdc(x, y);
    // Spider swings toward the shot
    spiderScreen.copy(spider.root.position).project(camera);
    pend.omega += Math.sign(v.x - spiderScreen.x || 1) * 1.8;
    pend.phiV += (Math.random() - 0.5) * 1.2;
    if (!inside) return;
    raycaster.setFromCamera(v, camera);
    webGroup.updateMatrixWorld();
    plane.setFromNormalAndCoplanarPoint(
      new THREE.Vector3(0, 0, 1).applyQuaternion(webGroup.quaternion),
      webGroup.position,
    );
    if (raycaster.ray.intersectPlane(plane, hitPoint)) {
      webGroup.worldToLocal(hitPoint);
      ripples.push({ x: hitPoint.x, y: hitPoint.y, t0: clock.elapsedTime });
      if (ripples.length > 6) ripples.shift();
    }
  };

  let lastScroll = window.scrollY;
  const onScroll = () => {
    const d = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    pend.omega += THREE.MathUtils.clamp(d * 0.004, -1.2, 1.2);
  };

  const onToggleRef = { current: onToggle };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("click", onClickCapture, true);
  window.addEventListener("web:shot", onShot);
  window.addEventListener("scroll", onScroll, { passive: true });

  // --- Visibility: only render while the hero is on screen and the tab is visible
  let visible = true;
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
  io.observe(container);

  // --- Loop
  const clock = new THREE.Clock();
  const posAttr = web.geo.getAttribute("position");
  const dewAttr = web.dewGeo.getAttribute("position");
  const topOffset = new THREE.Vector3();
  let raf = 0;
  let nextIdleKick = 3;

  const displace = (x, y, t) => {
    let z = 0.05 * Math.sin(t * 1.1 + (x + y) * 0.7);
    for (const r of ripples) {
      const age = t - r.t0;
      const d = Math.hypot(x - r.x, y - r.y);
      if (d > age * 7) continue;
      z += 0.45 * Math.exp(-1.8 * age) * Math.exp(-0.15 * d) * Math.sin(5 * d - 14 * age);
    }
    return z;
  };

  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) {
      clock.getDelta();
      return;
    }
    const dt = Math.min(clock.getDelta(), 1 / 30);
    const t = clock.elapsedTime;

    while (ripples.length && t - ripples[0].t0 > 2.5) ripples.shift();

    // Web: ripple + breathing, gentle tilt toward cursor
    for (let i = 0; i < web.base.length; i += 3) posAttr.array[i + 2] = displace(web.base[i], web.base[i + 1], t);
    posAttr.needsUpdate = true;
    for (let i = 0; i < web.dewBase.length; i += 3) dewAttr.array[i + 2] = displace(web.dewBase[i], web.dewBase[i + 1], t);
    dewAttr.needsUpdate = true;
    dewMat.opacity = 0.55 + 0.3 * Math.sin(t * 2.2);
    webGroup.rotation.x += (pointer.y * 0.3 - webGroup.rotation.x) * 0.05;
    webGroup.rotation.y += (pointer.x * 0.4 - webGroup.rotation.y) * 0.05;
    webGroup.rotation.z += dt * 0.03;

    // Spider: damped pendulum on a thread that shortens when hovered
    if (t > nextIdleKick) {
      pend.omega += (Math.random() - 0.5) * 0.5;
      nextIdleKick = t + 3 + Math.random() * 3;
    }
    pend.L += ((hovered ? hoverL : restL) - pend.L) * Math.min(1, dt * 4);
    const g = 9.8;
    pend.omega += (-(g / pend.L) * Math.sin(pend.theta) - 0.9 * pend.omega) * dt;
    pend.theta = THREE.MathUtils.clamp(pend.theta + pend.omega * dt, -1.2, 1.2);
    pend.phiV += (-(g / pend.L) * Math.sin(pend.phi) - 1.2 * pend.phiV) * dt;
    pend.phi = THREE.MathUtils.clamp(pend.phi + pend.phiV * dt, -0.6, 0.6);

    const p = spider.root.position;
    p.set(
      anchor.x + pend.L * Math.sin(pend.theta),
      anchor.y - pend.L * Math.cos(pend.theta) * Math.cos(pend.phi),
      pend.L * Math.sin(pend.phi),
    );
    spider.root.rotation.set(-pend.phi, Math.sin(t * 0.7) * 0.5, pend.theta);
    const agitation = 1 + Math.min(3, Math.abs(pend.omega));
    spider.legs.forEach((leg) => {
      const { side, i } = leg.userData;
      leg.rotation.z = side * Math.sin(t * 7 + i * 1.3) * 0.07 * agitation;
    });

    topOffset.set(-Math.sin(pend.theta), Math.cos(pend.theta), 0).multiplyScalar(0.36);
    const tp = threadGeo.getAttribute("position");
    tp.setXYZ(0, anchor.x, anchor.y, 0);
    tp.setXYZ(1, p.x + topOffset.x, p.y + topOffset.y, p.z);
    tp.needsUpdate = true;

    renderer.render(scene, camera);
  };
  tick();

  return {
    setActive,
    setLight,
    setOnToggle: (fn) => (onToggleRef.current = fn),
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("web:shot", onShot);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("spider-hover");
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) [].concat(o.material).forEach((m) => m.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
