"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const BRAND_CYAN = 0x00d4ff;
const BRAND_CYAN_DIM = 0x0099bb;

function fibonacciSphere(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

type Props = {
  className?: string;
  /** When false, animation pauses to save GPU while text labels are shown. */
  active?: boolean;
};

export function HeroGlobe({ className = "", active = true }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);

  activeRef.current = active;

  useEffect(() => {
    if (!containerRef.current) return;
    const mount: HTMLDivElement = containerRef.current;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    const globeRadius = 1.2;
    const sphereBounds = globeRadius * 1.08;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    mount.appendChild(canvas);

    function fitCamera() {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;

      const aspect = w / h;
      camera.aspect = aspect;
      const vFov = (camera.fov * Math.PI) / 180;
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const distV = sphereBounds / Math.sin(vFov / 2);
      const distH = sphereBounds / Math.sin(hFov / 2);
      camera.position.set(0, 0, Math.max(distV, distH) * 1.28);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    }

    const particleCount = 3200;
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(fibonacciSphere(particleCount, globeRadius), 3),
    );
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: BRAND_CYAN,
        size: 0.016,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    );

    const ico = new THREE.IcosahedronGeometry(globeRadius, 2);
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(ico),
      new THREE.LineBasicMaterial({
        color: BRAND_CYAN,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", ico.attributes.position);
    const nodes = new THREE.Points(
      nodeGeo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.055,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    );

    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(fibonacciSphere(140, globeRadius * 1.04), 3),
    );
    const halo = new THREE.Points(
      haloGeo,
      new THREE.PointsMaterial({
        color: BRAND_CYAN_DIM,
        size: 0.01,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    );

    const group = new THREE.Group();
    group.add(particles, wire, nodes, halo);
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const keyLight = new THREE.PointLight(BRAND_CYAN, 1.8, 20);
    keyLight.position.set(2, 1, 4);
    scene.add(keyLight);

    let pointerX = 0;
    let pointerY = 0;

    function onPointerMove(e: PointerEvent) {
      const rect = mount.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    function onPointerLeave() {
      pointerX = 0;
      pointerY = 0;
    }

    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerleave", onPointerLeave);

    function resize() {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      fitCamera();
      renderer.setSize(w, h, false);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let frameId = 0;
    const timer = new THREE.Timer();
    timer.connect(document);

    function animate(timestamp: number) {
      frameId = requestAnimationFrame(animate);

      if (!activeRef.current) return;

      timer.update(timestamp);
      const t = timer.getElapsed();

      if (!reduceMotion) {
        group.rotation.y = t * 0.12 + pointerX * 0.12;
        group.rotation.x = Math.sin(t * 0.08) * 0.04 + pointerY * -0.08;
      }

      renderer.render(scene, camera);
    }

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      timer.dispose();
      ro.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerleave", onPointerLeave);
      renderer.dispose();
      particleGeo.dispose();
      ico.dispose();
      wire.geometry.dispose();
      (wire.material as THREE.Material).dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      (particles.material as THREE.Material).dispose();
      (nodes.material as THREE.Material).dispose();
      (halo.material as THREE.Material).dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  return (
    <div
      ref={containerRef}
      className={`relative size-full min-h-0 bg-transparent ${className}`}
      aria-hidden
    />
  );
}
