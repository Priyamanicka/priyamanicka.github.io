import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// A calm, minimalist 3D "data field": a grid of points that ripples like a wave
// and gently follows the mouse, with a few floating wireframe shapes.
export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 3.2, 9);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Wave of points
    const COLS = 70;
    const ROWS = 40;
    const SPACING = 0.32;
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cA = new THREE.Color('#1f3a5f');
    const cB = new THREE.Color('#3aa39a');
    let i = 0;
    for (let x = 0; x < COLS; x++) {
      for (let z = 0; z < ROWS; z++) {
        positions[i * 3] = (x - COLS / 2) * SPACING;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (z - ROWS / 2) * SPACING;
        const c = cA.clone().lerp(cB, x / COLS);
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        i++;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.85 });
    const points = new THREE.Points(geo, mat);
    points.position.y = -1.4;
    scene.add(points);

    // Floating wireframe shapes
    const shapes = [];
    const shapeDefs = [
      { g: new THREE.IcosahedronGeometry(0.55, 0), p: [0.7, -1.3, 3.5], c: '#1f3a5f' },
      { g: new THREE.OctahedronGeometry(0.4, 0), p: [4.4, 2.1, -2], c: '#3aa39a' },
      { g: new THREE.TorusGeometry(0.35, 0.1, 8, 24), p: [2.8, 0.6, 1], c: '#c98b5b' },
    ];
    shapeDefs.forEach(({ g, p, c }) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.55 }));
      m.position.set(...p);
      m.userData.base = p[1];
      scene.add(m);
      shapes.push(m);
    });

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove);

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frame;
    const animate = () => {
      const t = reduceMotion ? 0 : clock.getElapsedTime();
      const pos = geo.attributes.position.array;
      for (let k = 0; k < count; k++) {
        const x = pos[k * 3];
        const z = pos[k * 3 + 2];
        pos[k * 3 + 1] = Math.sin(x * 0.6 + t * 0.9) * 0.35 + Math.cos(z * 0.8 + t * 0.6) * 0.25;
      }
      geo.attributes.position.needsUpdate = true;

      shapes.forEach((m, idx) => {
        m.rotation.x = t * (0.2 + idx * 0.1);
        m.rotation.y = t * (0.25 + idx * 0.05);
        m.position.y = m.userData.base + Math.sin(t + idx * 2) * 0.2;
      });

      camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.03;
      camera.position.y += (3.2 - mouse.y * 0.6 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      shapes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
