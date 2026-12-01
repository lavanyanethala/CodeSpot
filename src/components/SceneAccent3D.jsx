import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * SceneAccent3D
 * Subtle 3D spatial accent rendering interactive isometric DOM nodes,
 * bounding coordinate axes, and ambient glow lights using Three.js.
 */
export default function SceneAccent3D({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 260;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Geometries: Isometric Box Model + Transform Ring + Coordinate Hub
    const group = new THREE.Group();
    scene.add(group);

    // Wireframe Box Model Cube
    const boxGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const boxEdges = new THREE.EdgesGeometry(boxGeo);
    const boxMat = new THREE.LineBasicMaterial({
      color: 0x22D3EE,
      transparent: true,
      opacity: 0.75,
      linewidth: 1.5
    });
    const boxLine = new THREE.LineSegments(boxEdges, boxMat);
    group.add(boxLine);

    // Inner Glowing Core Cube
    const coreGeo = new THREE.BoxGeometry(1.0, 1.0, 1.0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const coreCube = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreCube);

    // Orbital Rotational Axis Ring
    const torusGeo = new THREE.TorusGeometry(1.6, 0.02, 16, 64);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0x00F5A0,
      transparent: true,
      opacity: 0.5
    });
    const torusRing = new THREE.Mesh(torusGeo, torusMat);
    torusRing.rotation.x = Math.PI / 3;
    group.add(torusRing);

    // Corner Vertex Nodes
    const sphereGeo = new THREE.SphereGeometry(0.06, 12, 12);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x22D3EE });
    const cornerOffsets = [
      [-0.9, -0.9, -0.9], [0.9, -0.9, -0.9], [-0.9, 0.9, -0.9], [0.9, 0.9, -0.9],
      [-0.9, -0.9, 0.9], [0.9, -0.9, 0.9], [-0.9, 0.9, 0.9], [0.9, 0.9, 0.9]
    ];
    cornerOffsets.forEach(([x, y, z]) => {
      const node = new THREE.Mesh(sphereGeo, sphereMat);
      node.position.set(x, y, z);
      group.add(node);
    });

    // Initial isometric rotation
    group.rotation.x = 0.5;
    group.rotation.y = 0.7;

    // 3. Mouse Interaction
    let targetRotX = 0.5;
    let targetRotY = 0.7;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = 0.7 + x * 0.8;
      targetRotX = 0.5 - y * 0.6;
    };

    window.addEventListener('mousemove', onMouseMove);

    // 4. Animation Loop
    let animId = null;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Smooth inertia rotation
      group.rotation.y += (targetRotY - group.rotation.y) * 0.05;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.05;

      // Subtle constant spatial drift
      torusRing.rotation.z += 0.008;
      coreCube.rotation.y -= 0.005;

      renderer.render(scene, camera);
    };
    animate();

    // 5. Resize handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 300;
      const newH = container.clientHeight || 260;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative flex items-center justify-center select-none pointer-events-auto ${className}`}
      title="Interactive 3D Spatial Geometry Engine"
    />
  );
}
