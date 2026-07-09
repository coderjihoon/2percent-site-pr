"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function disposeMaterial(material: THREE.Material | THREE.Material[]) {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }

  material.dispose();
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 8.2);

    const group = new THREE.Group();
    scene.add(group);

    const particleCount = 900;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);

    for (let index = 0; index < particleCount; index += 1) {
      const stride = index * 3;
      const radius = 1.2 + Math.random() * 4.3;
      const angle = Math.random() * Math.PI * 2;
      const depth = (Math.random() - 0.5) * 5.2;

      particlePositions[stride] = Math.cos(angle) * radius;
      particlePositions[stride + 1] = (Math.random() - 0.5) * 4.5;
      particlePositions[stride + 2] = Math.sin(angle) * radius + depth;
      particleSeeds[index] = Math.random();
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3),
    );
    particleGeometry.setAttribute(
      "aSeed",
      new THREE.BufferAttribute(particleSeeds, 1),
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x9a9a9a,
      depthWrite: false,
      opacity: 0.34,
      size: 0.018,
      transparent: true,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    const redMaterial = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      opacity: 0.92,
      transparent: true,
    });
    const dimRedMaterial = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      opacity: 0.22,
      transparent: true,
      wireframe: true,
    });
    const whiteLineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      opacity: 0.22,
      transparent: true,
    });

    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.72, 0.018, 150, 8, 2, 3),
      redMaterial,
    );
    core.position.set(0.62, -0.08, 0);
    group.add(core);

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.92, 0.004, 8, 160),
      dimRedMaterial,
    );
    orbit.rotation.set(1.14, 0.18, -0.44);
    orbit.position.set(0.5, -0.08, -0.4);
    group.add(orbit);

    const linePoints = [
      new THREE.Vector3(-2.9, -1.18, 0.2),
      new THREE.Vector3(-1.45, 0.22, -0.3),
      new THREE.Vector3(0.15, -0.38, 0.15),
      new THREE.Vector3(1.32, 0.8, -0.55),
      new THREE.Vector3(2.85, -0.35, 0),
    ];
    const strategyLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(linePoints),
      whiteLineMaterial,
    );
    group.add(strategyLine);

    const frameGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-3.1, 1.55, -0.2),
      new THREE.Vector3(2.95, 1.55, -0.2),
      new THREE.Vector3(2.95, -1.6, -0.2),
      new THREE.Vector3(-3.1, -1.6, -0.2),
      new THREE.Vector3(-3.1, 1.55, -0.2),
    ]);
    const frame = new THREE.Line(frameGeometry, whiteLineMaterial);
    frame.scale.set(0.92, 0.92, 1);
    group.add(frame);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height, true);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    resize();

    renderer.setAnimationLoop((time) => {
      const elapsed = time * 0.001;

      if (!prefersReducedMotion) {
        group.rotation.y = Math.sin(elapsed * 0.18) * 0.18 - 0.16;
        group.rotation.x = Math.sin(elapsed * 0.12) * 0.08;
        particles.rotation.y = elapsed * 0.035;
        core.rotation.x = elapsed * 0.28;
        core.rotation.y = elapsed * 0.42;
        orbit.rotation.z = -0.44 + elapsed * 0.08;
      }

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();

      particleGeometry.dispose();
      core.geometry.dispose();
      orbit.geometry.dispose();
      strategyLine.geometry.dispose();
      frameGeometry.dispose();
      disposeMaterial(particleMaterial);
      disposeMaterial(redMaterial);
      disposeMaterial(dimRedMaterial);
      disposeMaterial(whiteLineMaterial);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-hero-canvas=""
      className="hero_canvas_item"
      data-engine="three.js r160"
      style={{ opacity: 1 }}
      aria-hidden="true"
    />
  );
}
