import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-bleed Three.js 3D background that morphs theme per feature id.
 * Mounted once; scene rebuilt on `featureId` change. Pauses offscreen,
 * honors prefers-reduced-motion (single static frame), caps DPR at 2.
 */
const YELLOW = 0xffd400;
const WHITE = 0xffffff;

const themes = {
  release: 'release',
  rights: 'rights',
  copyright: 'copyright',
  artist: 'artist',
  catalog: 'catalog',
  starlinks: 'starlinks',
  splits: 'splits',
  support: 'support',
};

function makeRing(radius, color, opacity = 0.5, segments = 96) {
  const g = new THREE.RingGeometry(Math.max(0.01, radius), Math.max(0.02, radius + 0.04), segments);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide });
  return new THREE.Mesh(g, m);
}

function makePoints(count, spread, color, size = 0.06) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.6;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.85, sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending });
  return new THREE.Points(g, m);
}

// Build a themed group of meshes, returns { group, update(t, mouse) }.
function buildTheme(id, lowPower) {
  const group = new THREE.Group();
  const parts = [];
  const C = lowPower ? 0.5 : 1; // density factor

  switch (themes[id] || 'release') {
    case 'release': {
      // Stacked segment blocks assembling upward
      const count = 6;
      for (let i = 0; i < count; i++) {
        const w = 2.4 - i * 0.18;
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(w, 0.22, w),
          new THREE.MeshBasicMaterial({ color: i % 2 ? YELLOW : WHITE, transparent: true, opacity: 0.12 + i * 0.05 })
        );
        box.position.y = -3 + i * 0.5;
        box.userData.baseY = -3 + i * 0.5;
        group.add(box);
        parts.push((t) => { box.position.y = box.userData.baseY + Math.sin(t * 0.8 + i) * 0.12; box.rotation.y = t * 0.15 + i; });
      }
      parts.push((t) => { group.rotation.y = t * 0.12; group.position.y = Math.sin(t * 0.5) * 0.2; });
      break;
    }
    case 'rights': {
      // Pulsing concentric royalty rings
      const rings = [];
      for (let i = 0; i < 5; i++) {
        const r = 0.6 + i * 0.5;
        const ring = makeRing(r, i === 2 ? YELLOW : WHITE, 0.45 - i * 0.06, lowPower ? 48 : 96);
        ring.rotation.x = Math.PI / 2;
        group.add(ring);
        rings.push({ mesh: ring, r, phase: i * 0.6 });
      }
      parts.push((t) => {
        rings.forEach((r, i) => { const s = 1 + Math.sin(t * 1.1 + r.phase) * 0.08; r.mesh.scale.set(s, s, 1); r.mesh.material.opacity = (0.4 - i * 0.05) * (0.6 + 0.4 * Math.sin(t * 1.1 + r.phase)); });
        group.rotation.z = t * 0.08;
      });
      break;
    }
    case 'copyright': {
      // Scanning lattice grid with traveling match points
      const size = 4, div = lowPower ? 10 : 18;
      const grid = new THREE.GridHelper(size, div, YELLOW, WHITE);
      grid.material.transparent = true; grid.material.opacity = 0.18;
      grid.rotation.x = Math.PI / 6;
      group.add(grid);
      const scan = new THREE.Mesh(
        new THREE.PlaneGeometry(size, 0.12),
        new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.5 })
      );
      scan.rotation.x = Math.PI / 6; scan.position.y = 0;
      group.add(scan);
      const dots = makePoints(lowPower ? 40 : 120, 4, YELLOW, 0.07);
      group.add(dots);
      parts.push((t) => { scan.position.z = ((t * 0.6) % 4) - 2; dots.rotation.y = t * 0.1; group.rotation.y = Math.sin(t * 0.2) * 0.1; });
      break;
    }
    case 'artist': {
      // Orbiting avatar nodes around a central disc
      const core = new THREE.Mesh(
        new THREE.CircleGeometry(0.6, lowPower ? 32 : 64),
        new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.3 })
      );
      core.rotation.x = Math.PI / 2.2;
      group.add(core);
      const nodes = [];
      const n = lowPower ? 8 : 16;
      for (let i = 0; i < n; i++) {
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 12, 12),
          new THREE.MeshBasicMaterial({ color: i % 3 ? WHITE : YELLOW, transparent: true, opacity: 0.85 })
        );
        node.userData = { r: 1.6 + (i % 3) * 0.5, a: (i / n) * Math.PI * 2, speed: 0.3 + (i % 4) * 0.08, y: (i % 5) * 0.2 - 0.4 };
        group.add(node);
        nodes.push(node);
      }
      parts.push((t) => {
        nodes.forEach((nd) => { nd.userData.a += nd.userData.speed * 0.016; nd.position.set(Math.cos(nd.userData.a) * nd.userData.r, nd.userData.y + Math.sin(t + nd.userData.a) * 0.1, Math.sin(nd.userData.a) * nd.userData.r); });
        core.material.opacity = 0.25 + 0.1 * Math.sin(t * 1.5);
        group.rotation.y = t * 0.05;
      });
      break;
    }
    case 'catalog': {
      // Rotating stacked vinyl records
      for (let i = 0; i < 4; i++) {
        const r = 1.6 - i * 0.2;
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, 0.08, lowPower ? 32 : 64),
          new THREE.MeshBasicMaterial({ color: i === 1 ? YELLOW : WHITE, transparent: true, opacity: 0.18 - i * 0.02, side: THREE.DoubleSide })
        );
        disc.rotation.x = Math.PI / 2;
        disc.position.z = -i * 0.5;
        group.add(disc);
        const lbl = makeRing(r * 0.35, i === 1 ? WHITE : YELLOW, 0.6, 48);
        lbl.rotation.x = Math.PI / 2; lbl.position.z = -i * 0.5 + 0.02;
        group.add(lbl);
        const speed = (i % 2 ? -1 : 1) * (0.2 + i * 0.05);
        parts.push((t) => { disc.rotation.z = t * speed; lbl.rotation.z = t * speed; });
      }
      parts.push((t) => { group.rotation.x = Math.PI / 8 + Math.sin(t * 0.3) * 0.05; group.position.y = Math.sin(t * 0.4) * 0.1; });
      break;
    }
    case 'starlinks': {
      // Connected node web with traveling link pulses
      const n = lowPower ? 14 : 26;
      const nodes = [];
      for (let i = 0; i < n; i++) {
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.07, 10, 10),
          new THREE.MeshBasicMaterial({ color: i % 4 ? WHITE : YELLOW, transparent: true, opacity: 0.8 })
        );
        const p = new THREE.Vector3((Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
        node.position.copy(p); node.userData.base = p.clone();
        group.add(node); nodes.push(node);
      }
      const lineMat = new THREE.LineBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.22 });
      const lineGeo = new THREE.BufferGeometry().setFromPoints(
        nodes.flatMap((a, i) => nodes.slice(i + 1).filter((b) => a.position.distanceTo(b.position) < 1.8).map((b) => [a.position, b.position]).flat())
      );
      const lines = new THREE.LineSegments(lineGeo, lineMat);
      group.add(lines);
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 12, 12),
        new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.9 })
      );
      group.add(pulse);
      let pi = 0, seg = 0;
      const segs = [];
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) if (nodes[i].position.distanceTo(nodes[j].position) < 1.8) segs.push([i, j]);
      parts.push((t) => {
        nodes.forEach((nd, i) => { nd.position.y = nd.userData.base.y + Math.sin(t * 0.6 + i) * 0.15; });
        if (segs.length) {
          const [a, b] = segs[seg % segs.length];
          const k = (t * 0.7) % 1;
          pulse.position.lerpVectors(nodes[a].position, nodes[b].position, k);
          pulse.material.opacity = 0.9 * (1 - Math.abs(k - 0.5) * 2);
          if (k > 0.98) seg++;
        }
        group.rotation.y = t * 0.06;
      });
      break;
    }
    case 'splits': {
      // Flowing split particle streams diverging
      const streams = [];
      for (let s = 0; s < 5; s++) {
        const pts = makePoints(lowPower ? 60 : 160, 1, s % 2 ? YELLOW : WHITE, 0.05);
        const angle = (s / 5) * Math.PI * 2;
        pts.rotation.y = angle;
        pts.userData = { angle, spread: 0.5 + s * 0.2 };
        group.add(pts); streams.push(pts);
      }
      parts.push((t) => {
        streams.forEach((st, i) => { st.rotation.y = st.userData.angle + t * 0.1 * (i % 2 ? 1 : -1); st.position.x = Math.cos(st.userData.angle) * st.userData.spread; st.position.z = Math.sin(st.userData.angle) * st.userData.spread; });
        group.rotation.y = t * 0.04;
      });
      break;
    }
    case 'support': {
      // Soft radial beacon waves
      const waves = [];
      for (let i = 0; i < 4; i++) {
        const w = makeRing(0.4 + i * 0.6, i === 1 ? YELLOW : WHITE, 0.5 - i * 0.08, lowPower ? 48 : 96);
        w.rotation.x = Math.PI / 2;
        w.userData.phase = i * 0.7;
        group.add(w); waves.push(w);
      }
      parts.push((t) => {
        waves.forEach((w, i) => { const s = 1 + ((t * 0.4 + w.userData.phase) % 2) * 0.6; w.scale.set(s, s, 1); w.material.opacity = Math.max(0, 0.5 - i * 0.08 - ((t * 0.4 + w.userData.phase) % 2) * 0.2); });
        group.rotation.z = t * 0.05;
      });
      break;
    }
  }

  return {
    group,
    update: (t, mouse) => {
      parts.forEach((p) => p(t));
      group.rotation.x = mouse.y * 0.2;
      group.rotation.y += mouse.x * 0.001;
    },
  };
}

export default function FeatureBackground3D({ featureId }) {
  const mountRef = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !lowPower, powerPreference: 'high-performance' });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      const r = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    mount.addEventListener('mousemove', onMove);

    let current = buildTheme(featureId, lowPower);
    scene.add(current.group);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.05 });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf;
    const render = () => {
      raf = requestAnimationFrame(render);
      if (!visible) return;
      const t = clock.getElapsedTime();
      current.update(t, mouse);
      renderer.render(scene, camera);
    };
    if (reduced) { current.update(0, mouse); renderer.render(scene, camera); }
    else render();

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    stateRef.current = {
      setTheme: (id) => {
        scene.remove(current.group);
        current.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
        current = buildTheme(id, lowPower);
        scene.add(current.group);
        if (reduced) { current.update(0, mouse); renderer.render(scene, camera); }
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mount.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      current.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []); // mount once

  // Rebuild scene when feature changes
  useEffect(() => {
    if (stateRef.current) stateRef.current.setTheme(featureId);
  }, [featureId]);

  return <div ref={mountRef} className="absolute inset-0 z-0" aria-hidden="true" />;
}