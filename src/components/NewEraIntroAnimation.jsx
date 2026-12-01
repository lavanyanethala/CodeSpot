import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function NewEraIntroAnimation({ onComplete }) {
  const mountRef = useRef(null);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  // High-level state synced with the 3D timeline:
  // stage 0: "Say goodbye" (0.0s - 0.8s)
  // stage 1: "Inefficient searches" & "conflicted interests" (0.8s - 1.9s)
  // stage 2: Toggle appears & "Hello to" (1.9s - 2.8s)
  // stage 3: Toggle flips ON! Flash to clean white studio & "a new era" (2.8s - 4.5s)
  // stage 4: Stable final state (4.5s+)
  const [currentStage, setCurrentStage] = useState(0);
  const [isToggledOn, setIsToggledOn] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Store mutable state for 60 FPS animation loop
  const stateRef = useRef({
    stage: 0,
    isToggledOn: false,
    manualMode: false,
    lightMix: 0, // 0 = dark cosmic, 1 = studio white
    heroPos: new THREE.Vector3(0, 10, 0),
    ballTrail: []
  });

  const handleProceed = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 600);
  };

  const resetSequence = () => {
    startTimeRef.current = performance.now();
    stateRef.current.manualMode = false;
    stateRef.current.stage = 0;
    stateRef.current.isToggledOn = false;
    setCurrentStage(0);
    setIsToggledOn(false);
  };

  const handleManualToggle = () => {
    stateRef.current.manualMode = true;
    const nextState = !stateRef.current.isToggledOn;
    stateRef.current.isToggledOn = nextState;
    stateRef.current.stage = nextState ? 3 : 2;
    setIsToggledOn(nextState);
    setCurrentStage(nextState ? 3 : 2);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0.9, 1.55, 11.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. High-End 4D Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0x0c192c, 2.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.0);
    keyLight.position.set(6, 10, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    rimLight.position.set(-8, 5, 4);
    scene.add(rimLight);

    const accentLight = new THREE.DirectionalLight(0xf59e0b, 2.0);
    accentLight.position.set(8, -2, 6);
    scene.add(accentLight);

    const studioLight = new THREE.DirectionalLight(0xffffff, 0);
    studioLight.position.set(0, 10, 12);
    scene.add(studioLight);

    // Helper: Create JS Yellow Cube Texture (Official JS Branding)
    const createJsTexture = () => {
      const size = 512;
      const cvs = document.createElement('canvas');
      cvs.width = size; cvs.height = size;
      const ctx = cvs.getContext('2d');
      // Background vibrant JS yellow
      ctx.fillStyle = '#f7df1e';
      ctx.fillRect(0, 0, size, size);
      // Subtle gold inner border
      ctx.strokeStyle = '#e5ce10';
      ctx.lineWidth = 20;
      ctx.strokeRect(10, 10, size - 20, size - 20);
      // Official JS Typography
      ctx.fillStyle = '#000000';
      ctx.font = '900 240px Inter, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('JS', size - 36, size - 32);
      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;
      return tex;
    };

    // Helper: Create HTML5 Texture (Official Two-Tone HTML5 Shield Branding)
    const createHtmlTexture = () => {
      const size = 512;
      const cvs = document.createElement('canvas');
      cvs.width = size; cvs.height = size;
      const ctx = cvs.getContext('2d');
      // Deep charcoal backdrop circle
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(256, 256, 255, 0, Math.PI * 2);
      ctx.fill();
      // Outer circular neon orange border
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.stroke();
      // Shield left half
      ctx.fillStyle = '#e44d26';
      ctx.beginPath();
      ctx.moveTo(110, 95);
      ctx.lineTo(256, 95);
      ctx.lineTo(256, 420);
      ctx.lineTo(138, 382);
      ctx.closePath();
      ctx.fill();
      // Shield right half
      ctx.fillStyle = '#f16529';
      ctx.beginPath();
      ctx.moveTo(256, 95);
      ctx.lineTo(402, 95);
      ctx.lineTo(374, 382);
      ctx.lineTo(256, 420);
      ctx.closePath();
      ctx.fill();
      // White bold HTML5 typography
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 86px Inter, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 12;
      ctx.fillText('HTML5', 256, 256);
      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;
      return tex;
    };

    // Helper: Create CSS3 Texture (Official Two-Tone CSS3 Shield Branding)
    const createCssTexture = () => {
      const size = 512;
      const cvs = document.createElement('canvas');
      cvs.width = size; cvs.height = size;
      const ctx = cvs.getContext('2d');
      // Deep charcoal backdrop circle
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(256, 256, 255, 0, Math.PI * 2);
      ctx.fill();
      // Outer circular neon blue border
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.stroke();
      // Shield left half
      ctx.fillStyle = '#264de4';
      ctx.beginPath();
      ctx.moveTo(110, 95);
      ctx.lineTo(256, 95);
      ctx.lineTo(256, 420);
      ctx.lineTo(138, 382);
      ctx.closePath();
      ctx.fill();
      // Shield right half
      ctx.fillStyle = '#2965f1';
      ctx.beginPath();
      ctx.moveTo(256, 95);
      ctx.lineTo(402, 95);
      ctx.lineTo(374, 382);
      ctx.lineTo(256, 420);
      ctx.closePath();
      ctx.fill();
      // White bold CSS3 typography
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 90px Inter, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 12;
      ctx.fillText('CSS3', 256, 256);
      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;
      return tex;
    };

    // Helper: Create React Texture (Official React Cyan Atom on Deep Navy)
    const createReactTexture = () => {
      const size = 512;
      const cvs = document.createElement('canvas');
      cvs.width = size; cvs.height = size;
      const ctx = cvs.getContext('2d');
      // Deep tech navy backdrop circle
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(256, 256, 255, 0, Math.PI * 2);
      ctx.fill();
      // Glowing cyan border
      ctx.strokeStyle = '#00d8ff';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.stroke();
      // Center atom nucleus
      ctx.fillStyle = '#00d8ff';
      ctx.beginPath();
      ctx.arc(256, 215, 34, 0, Math.PI * 2);
      ctx.fill();
      // 3 Orbit ellipses
      ctx.lineWidth = 12;
      const drawEllipse = (angle) => {
        ctx.save();
        ctx.translate(256, 215);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, 135, 52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      };
      drawEllipse(0);
      drawEllipse(Math.PI / 3);
      drawEllipse(-Math.PI / 3);
      // Bold "React" label
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 80px Inter, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 12;
      ctx.fillText('React', 256, 408);
      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;
      return tex;
    };

    // 3. STEP-BY-STEP STAIRCASE PLATFORMS & 3D TECH EMBLEMS (HTML5 -> CSS3 -> JS -> React -> Toggle)
    const createStepPlatform = (colorHex) => {
      const group = new THREE.Group();

      // Top Frosted Obsidian Glass Step Slab
      const slabGeo = new THREE.BoxGeometry(1.85, 0.18, 1.3);
      const slabMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        emissive: colorHex,
        emissiveIntensity: 0.18,
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.75,
        thickness: 0.6,
        transparent: true,
        opacity: 0.88,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
      });
      const slab = new THREE.Mesh(slabGeo, slabMat);
      group.add(slab);

      // Glowing Neon Edge Strip along bottom
      const rimGeo = new THREE.BoxGeometry(1.89, 0.04, 1.34);
      const rimMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.y = -0.09;
      group.add(rim);

      // Shockwave Ripple Ring (lies flat on step surface)
      const ringGeo = new THREE.RingGeometry(0.18, 0.35, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
      });
      const ripple = new THREE.Mesh(ringGeo, ringMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.y = 0.095;
      group.add(ripple);

      group.userData = { slab, rim, ripple, hitProgress: 0 };
      return group;
    };

    // Helper: Create High-Definition 3D Tech Emblem Plaque / Object
    const create3DEmblem = (type, colorHex) => {
      const group = new THREE.Group();

      if (type === 'js') {
        // 3D Golden Cube for JavaScript!
        const cubeMat = new THREE.MeshStandardMaterial({
          map: createJsTexture(),
          roughness: 0.18,
          metalness: 0.35
        });
        const cube = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.82, 0.82), cubeMat);
        group.add(cube);

        // Glowing base pedestal ring
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.03, 16, 32), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = -0.44;
        group.add(ring);

        group.userData = { cube, ring, type: 'js' };
        return group;
      }

      // For HTML5, CSS3, React: High-end 3D Bevelled Medallion Plaque facing camera (+Z)
      const coinMat = new THREE.MeshStandardMaterial({
        color: 0x111827,
        roughness: 0.25,
        metalness: 0.8
      });
      // Cylinder rotated 90 deg around X so flat circular faces point along Z!
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.10, 64), coinMat);
      coin.rotation.x = Math.PI / 2;
      group.add(coin);

      // Glowing Neon Bevel Outer Trim
      const rimMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.035, 16, 64), rimMat);
      group.add(rim);

      // Front Face: CircleGeometry with crisp CanvasTexture facing camera (+Z)
      let tex;
      if (type === 'html') tex = createHtmlTexture();
      else if (type === 'css') tex = createCssTexture();
      else if (type === 'react') tex = createReactTexture();

      const faceMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: false
      });
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.63, 64), faceMat);
      face.position.z = 0.055;
      group.add(face);

      // Back Face: Dark alloy circle facing -Z
      const backMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.4,
        metalness: 0.9
      });
      const back = new THREE.Mesh(new THREE.CircleGeometry(0.63, 64), backMat);
      back.rotation.y = Math.PI;
      back.position.z = -0.055;
      group.add(back);

      // For React: Add 3D rotating orbital electron rings
      const orbitRings = [];
      if (type === 'react') {
        const orbitMat = new THREE.MeshBasicMaterial({
          color: 0x00d8ff,
          transparent: true,
          opacity: 0.75
        });
        const angles = [0, Math.PI / 3, -Math.PI / 3];
        angles.forEach(ang => {
          const oMesh = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.016, 8, 48), orbitMat);
          oMesh.rotation.x = Math.PI / 3.2;
          oMesh.rotation.z = ang;
          group.add(oMesh);
          orbitRings.push(oMesh);
        });
      }

      group.userData = { coin, rim, face, orbitRings, type };
      return group;
    };

    // Step 1: HTML5 Platform & Upright Medallion (Top Step)
    const step1 = createStepPlatform(0xf97316);
    step1.position.set(3.6, 3.3, 0.0);
    scene.add(step1);
    const htmlEmblem = create3DEmblem('html', 0xf97316);
    htmlEmblem.position.set(3.6, 4.25, -0.45);
    scene.add(htmlEmblem);

    // Step 2: CSS3 Platform & Upright Medallion
    const step2 = createStepPlatform(0x3b82f6);
    step2.position.set(1.8, 2.2, 0.0);
    scene.add(step2);
    const cssEmblem = create3DEmblem('css', 0x3b82f6);
    cssEmblem.position.set(1.8, 3.15, -0.45);
    scene.add(cssEmblem);

    // Step 3: JavaScript Platform & 3D Golden Cube
    const step3 = createStepPlatform(0xeab308);
    step3.position.set(0.0, 1.1, 0.0);
    scene.add(step3);
    const jsEmblem = create3DEmblem('js', 0xeab308);
    jsEmblem.position.set(0.0, 2.05, -0.45);
    jsEmblem.rotation.set(0.22, 0.35, 0.08);
    scene.add(jsEmblem);

    // Step 4: React Platform & Upright Medallion with Orbit Rings
    const step4 = createStepPlatform(0x06b6d4);
    step4.position.set(-1.8, 0.0, 0.0);
    scene.add(step4);
    const reactEmblem = create3DEmblem('react', 0x06b6d4);
    reactEmblem.position.set(-1.8, 0.95, -0.45);
    scene.add(reactEmblem);

    // E. Hero Ball (Glossy Cyan Sphere with High-End Clearcoat)
    const heroMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    const heroBall = new THREE.Mesh(new THREE.SphereGeometry(0.58, 48, 48), heroMat);
    heroBall.position.set(3.6, 7.8, 0.05);
    scene.add(heroBall);

    // F. Smooth Luminous Comet Trail Spheres
    const trailSpheres = [];
    const trailCount = 5;
    for (let i = 0; i < trailCount; i++) {
      const tMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.4 * (1 - i / trailCount)
      });
      const tMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.58 * (1 - (i + 1) * 0.15), 24, 24),
        tMat
      );
      tMesh.position.set(0, 20, 0);
      scene.add(tMesh);
      trailSpheres.push(tMesh);
    }

    const allStepMeshes = [step1, step2, step3, step4, htmlEmblem, cssEmblem, jsEmblem, reactEmblem, heroBall];

    // 4. Animation Loop
    startTimeRef.current = performance.now();

    const animate = (time) => {
      animFrameRef.current = requestAnimationFrame(animate);

      const elapsed = (time - startTimeRef.current) / 1000;
      const state = stateRef.current;

      // Handle automatic timeline advancement if not in manual mode
      if (!state.manualMode) {
        if (elapsed < 0.7) {
          if (state.stage !== 0) {
            state.stage = 0;
            setCurrentStage(0);
          }
        } else if (elapsed < 5.4) {
          if (state.stage !== 1) {
            state.stage = 1;
            setCurrentStage(1);
          }
        } else if (elapsed < 6.5) {
          if (state.stage !== 2 && state.stage < 3) {
            state.stage = 3;
            state.isToggledOn = true;
            setCurrentStage(3);
            setIsToggledOn(true);
          }
        } else {
          if (state.stage !== 4) {
            state.stage = 4;
            setCurrentStage(4);
          }
          // DO NOT auto-proceed. Remains permanently on the New Era view until the user clicks "Launch Frontend Studio".
        }
      }

      // Smooth Light Transition (Dark Cosmic -> Studio White)
      const targetLightMix = state.isToggledOn ? 1.0 : 0.0;
      state.lightMix += (targetLightMix - state.lightMix) * 0.08;

      ambientLight.color.setRGB(
        0.05 + 0.95 * state.lightMix,
        0.08 + 0.92 * state.lightMix,
        0.18 + 0.82 * state.lightMix
      );
      ambientLight.intensity = 2.2 + 1.8 * state.lightMix;
      studioLight.intensity = state.lightMix * 4.0;
      keyLight.intensity = (1.0 - state.lightMix * 0.7) * 4.0;
      rimLight.intensity = (1.0 - state.lightMix * 0.8) * 3.0;
      accentLight.intensity = (1.0 - state.lightMix * 0.8) * 2.0;

      // Subtle breathing hover on emblems (makes 3D scene feel alive)
      const hoverTime = time * 0.002;
      htmlEmblem.position.y = 4.25 + Math.sin(hoverTime) * 0.04;
      cssEmblem.position.y = 3.15 + Math.sin(hoverTime + 1.2) * 0.04;
      jsEmblem.position.y = 2.05 + Math.sin(hoverTime + 2.4) * 0.04;
      reactEmblem.position.y = 0.95 + Math.sin(hoverTime + 3.6) * 0.04;

      if (jsEmblem.userData.cube) {
        jsEmblem.userData.cube.rotation.y += 0.012;
      }
      if (reactEmblem.userData.orbitRings) {
        reactEmblem.userData.orbitRings.forEach((r, i) => {
          r.rotation.z += 0.02 * (i % 2 === 0 ? 1 : -1);
        });
      }

      // When in white studio mode, push objects back smoothly and hide cleanly
      const objScale = state.isToggledOn ? Math.max(0.0, 1.0 - state.lightMix * 2.5) : 1.0;
      const isVisible = objScale > 0.01;
      allStepMeshes.forEach(mesh => {
        mesh.scale.setScalar(objScale);
        mesh.visible = isVisible;
      });

      // Pure Step-by-Step Staircase Bouncing Trajectory (ZERO circular motion)
      // Step 1: HTML5 (3.6, 4.0)
      // Step 2: CSS3 (1.8, 2.9)
      // Step 3: JS (0.0, 1.8)
      // Step 4: React (-1.8, 0.7)
      // Socket / Toggle: (-3.0, -0.4)
      if (state.stage === 0) {
        heroBall.position.set(3.6, 7.8, 0.05);
        heroBall.scale.set(1 * objScale, 1 * objScale, 1 * objScale);
      } else if (state.stage === 1) {
        if (elapsed < 1.65) {
          // --- DROP onto Step 1 (HTML5 at 3.6, 4.0) ---
          const p = Math.min(1.0, Math.max(0, (elapsed - 0.7) / 0.95));
          const ease = p * p;
          heroBall.position.set(3.6, 7.8 + (4.0 - 7.8) * ease, 0.05);

          // Squash & stretch physics
          if (p > 0.82) {
            const hit = (p - 0.82) / 0.18;
            heroBall.scale.set(1.22 * objScale, 0.78 * objScale, 1.22 * objScale);
            step1.position.y = 3.3 - Math.sin(hit * Math.PI) * 0.09;
            step1.userData.ripple.scale.setScalar(1.0 + hit * 3.8);
            step1.userData.ripple.material.opacity = (1 - hit) * 0.8;
            htmlEmblem.scale.setScalar((1.0 + Math.sin(hit * Math.PI) * 0.14) * objScale);
          } else {
            heroBall.scale.set(0.9 * objScale, 1.14 * objScale, 0.9 * objScale);
          }
        } else if (elapsed < 2.6) {
          // --- HOP 1: Step 1 (HTML5) to Step 2 (CSS3 at 1.8, 2.9) ---
          const p = Math.min(1.0, Math.max(0, (elapsed - 1.65) / 0.95));
          const x = 3.6 + (1.8 - 3.6) * p;
          const y = 4.0 + (2.9 - 4.0) * p + 4 * 0.95 * p * (1 - p); // Parabolic hop arc
          heroBall.position.set(x, y, 0.05);

          // Squash & stretch physics
          if (p < 0.15) {
            const reb = p / 0.15;
            heroBall.scale.set((1.22 - 0.32 * reb) * objScale, (0.78 + 0.36 * reb) * objScale, (1.22 - 0.32 * reb) * objScale);
          } else if (p > 0.82) {
            const hit = (p - 0.82) / 0.18;
            heroBall.scale.set(1.22 * objScale, 0.78 * objScale, 1.22 * objScale);
            step2.position.y = 2.2 - Math.sin(hit * Math.PI) * 0.09;
            step2.userData.ripple.scale.setScalar(1.0 + hit * 3.8);
            step2.userData.ripple.material.opacity = (1 - hit) * 0.8;
            cssEmblem.scale.setScalar((1.0 + Math.sin(hit * Math.PI) * 0.14) * objScale);
          } else {
            heroBall.scale.set(0.9 * objScale, 1.14 * objScale, 0.9 * objScale);
          }
        } else if (elapsed < 3.55) {
          // --- HOP 2: Step 2 (CSS3) to Step 3 (JavaScript at 0.0, 1.8) ---
          const p = Math.min(1.0, Math.max(0, (elapsed - 2.6) / 0.95));
          const x = 1.8 + (0.0 - 1.8) * p;
          const y = 2.9 + (1.8 - 2.9) * p + 4 * 0.95 * p * (1 - p); // Parabolic hop arc
          heroBall.position.set(x, y, 0.05);

          // Squash & stretch physics
          if (p < 0.15) {
            const reb = p / 0.15;
            heroBall.scale.set((1.22 - 0.32 * reb) * objScale, (0.78 + 0.36 * reb) * objScale, (1.22 - 0.32 * reb) * objScale);
          } else if (p > 0.82) {
            const hit = (p - 0.82) / 0.18;
            heroBall.scale.set(1.22 * objScale, 0.78 * objScale, 1.22 * objScale);
            step3.position.y = 1.1 - Math.sin(hit * Math.PI) * 0.09;
            step3.userData.ripple.scale.setScalar(1.0 + hit * 3.8);
            step3.userData.ripple.material.opacity = (1 - hit) * 0.8;
            jsEmblem.scale.setScalar((1.0 + Math.sin(hit * Math.PI) * 0.18) * objScale);
            if (jsEmblem.userData.cube) jsEmblem.userData.cube.rotation.y += 0.05;
          } else {
            heroBall.scale.set(0.9 * objScale, 1.14 * objScale, 0.9 * objScale);
          }
        } else if (elapsed < 4.5) {
          // --- HOP 3: Step 3 (JavaScript) to Step 4 (ReactJS at -1.8, 0.7) ---
          const p = Math.min(1.0, Math.max(0, (elapsed - 3.55) / 0.95));
          const x = 0.0 + (-1.8 - 0.0) * p;
          const y = 1.8 + (0.7 - 1.8) * p + 4 * 0.95 * p * (1 - p); // Parabolic hop arc
          heroBall.position.set(x, y, 0.05);

          // Squash & stretch physics
          if (p < 0.15) {
            const reb = p / 0.15;
            heroBall.scale.set((1.22 - 0.32 * reb) * objScale, (0.78 + 0.36 * reb) * objScale, (1.22 - 0.32 * reb) * objScale);
          } else if (p > 0.82) {
            const hit = (p - 0.82) / 0.18;
            heroBall.scale.set(1.22 * objScale, 0.78 * objScale, 1.22 * objScale);
            step4.position.y = 0.0 - Math.sin(hit * Math.PI) * 0.09;
            step4.userData.ripple.scale.setScalar(1.0 + hit * 3.8);
            step4.userData.ripple.material.opacity = (1 - hit) * 0.8;
            reactEmblem.scale.setScalar((1.0 + Math.sin(hit * Math.PI) * 0.16) * objScale);
            if (reactEmblem.userData.orbitRings) {
              reactEmblem.userData.orbitRings.forEach(r => r.rotation.z += 0.08);
            }
          } else {
            heroBall.scale.set(0.9 * objScale, 1.14 * objScale, 0.9 * objScale);
          }
        } else {
          // --- HOP 4: Step 4 (ReactJS) to Toggle Switch socket at (-3.0, -0.4) ---
          const p = Math.min(1.0, Math.max(0, (elapsed - 4.5) / 0.9));
          const x = -1.8 + (-3.0 - -1.8) * p;
          const y = 0.7 + (-0.4 - 0.7) * p + 4 * 0.45 * p * (1 - p); // Low final landing hop
          heroBall.position.set(x, y, 0.05 * (1 - p));

          if (p > 0.85) {
            heroBall.scale.set(1.1 * objScale, 0.9 * objScale, 1.1 * objScale);
          } else {
            heroBall.scale.set(1.0 * objScale, 1.0 * objScale, 1.0 * objScale);
          }
        }
      } else {
        // --- Ball inside Toggle switch! Moves smoothly to right slot (-0.7) ---
        const targetX = state.isToggledOn ? -0.7 : -3.0;
        heroBall.position.x += (targetX - heroBall.position.x) * 0.15;
        heroBall.position.y += (-0.4 - heroBall.position.y) * 0.15;
        heroBall.position.z = 0;
        heroBall.scale.set(1, 1, 1);
      }

      // Smooth Comet Trail History
      state.ballTrail.unshift(heroBall.position.clone());
      if (state.ballTrail.length > trailCount * 4) {
        state.ballTrail.pop();
      }

      trailSpheres.forEach((tMesh, idx) => {
        const historyIdx = (idx + 1) * 2;
        if (state.ballTrail[historyIdx] && state.stage <= 1) {
          tMesh.position.copy(state.ballTrail[historyIdx]);
          tMesh.scale.setScalar(objScale * (1 - (idx + 1) * 0.15));
        } else {
          tMesh.position.set(0, 20, 0);
        }
      });

      // 4D Interactive Camera Tracking & Mouse Tilt
      const targetCamX = (state.stage <= 1 ? 0.9 : 0.0) + (mouseTilt.x * 0.45);
      const targetCamY = (state.stage <= 1 ? 1.65 : 0.0) + (mouseTilt.y * 0.45);
      const targetCamZ = state.stage <= 1 ? 11.5 : 13.5;
      camera.position.x += (targetCamX - camera.position.x) * 0.055;
      camera.position.y += (targetCamY - camera.position.y) * 0.055;
      camera.position.z += (targetCamZ - camera.position.z) * 0.055;
      camera.lookAt(state.stage <= 1 ? 0.9 : 0.0, state.stage <= 1 ? 1.65 : 0.0, 0);

      renderer.render(scene, camera);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // Handle Resize
    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = -(e.clientY / window.innerHeight - 0.5) * 2;
      setMouseTilt({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        handleProceed();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const isLightMode = currentStage >= 3 && isToggledOn;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-all duration-700 ease-in-out select-none font-sans ${
        isLightMode ? 'bg-[#f4f6fa] text-slate-900' : 'bg-[#040817] text-white'
      } ${isExiting ? 'opacity-0 scale-102 pointer-events-none' : 'opacity-100 scale-100'}`}
    >
      {/* 1. THREE.JS 4D WEBGL CANVAS MOUNT */}
      <div ref={mountRef} className="absolute inset-0 z-10 pointer-events-none" />

      {/* 2. BACKGROUND MESH LIGHTING (Cosmic Midnight vs Pure Studio Vignette) */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          isLightMode ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background: 'radial-gradient(circle at 45% 45%, #0c1a3b 0%, #060b20 45%, #020512 100%)'
        }}
      />
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          isLightMode ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(ellipse at 50% 35%, #ffffff 0%, #f8fafc 55%, #e2e8f0 100%)'
        }}
      />

      {/* 3. TOP BAR BRAND */}
      <div className="absolute top-6 left-6 z-40">
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md transition-all ${
            isLightMode
              ? 'bg-white/80 border-slate-200 text-slate-800 shadow-sm'
              : 'bg-white/10 border-white/15 text-white shadow-lg'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isLightMode ? 'text-cyan-600' : 'text-cyan-400 animate-pulse'}`} />
          <span className="text-xs font-bold tracking-wider uppercase">
            CodeSpot • A New Era
          </span>
        </div>
      </div>



      {/* 6. CENTER STAGE: THE TOGGLE SWITCH & "HELLO TO A NEW ERA" HEADLINE */}
      <div
        className={`relative z-40 flex items-center justify-center gap-4 sm:gap-6 px-4 transition-all duration-700 ${
          currentStage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {/* THE 3D TOGGLE SWITCH CAPSULE */}
        <div
          onClick={handleManualToggle}
          className={`relative h-12 sm:h-14 rounded-full p-1.5 flex items-center transition-all duration-700 cursor-pointer ${
            isLightMode
              ? 'w-24 sm:w-28 bg-[#00c2cb] border-2 border-[#00afb8]'
              : 'w-24 sm:w-28 bg-white/12 border border-white/25 backdrop-blur-xl'
          }`}
          style={{
            boxShadow: isLightMode
              ? 'inset 0 3px 6px rgba(0,0,0,0.18), 0 12px 30px rgba(0, 194, 203, 0.35)'
              : 'inset 0 2px 4px rgba(255,255,255,0.2), 0 15px 35px rgba(0,0,0,0.6)'
          }}
          title="Click to toggle New Era"
        >
          {/* Inner 3D Knob Ball (Slides from Left to Right) */}
          <div
            className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full transition-all duration-700 ease-out flex items-center justify-center shadow-lg ${
              isLightMode
                ? 'translate-x-[48px] sm:translate-x-[56px] shadow-cyan-950/40'
                : 'translate-x-0 shadow-black/50'
            }`}
          >
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <defs>
                <radialGradient id="knobBall3D" cx="30%" cy="25%" r="70%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="35%" stopColor="#67b8de" />
                  <stop offset="75%" stopColor="#2288ba" />
                  <stop offset="100%" stopColor="#0d4e72" />
                </radialGradient>
              </defs>
              <circle cx="20" cy="20" r="18" fill="url(#knobBall3D)" />
              <ellipse cx="14" cy="12" rx="5" ry="2.5" fill="#ffffff" opacity="0.85" transform="rotate(-20 14 12)" />
            </svg>
          </div>
        </div>

        {/* HEADLINE: "Hello to a new era" */}
        <div className="flex items-baseline gap-2.5 sm:gap-3.5">
          <span
            className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight transition-colors duration-700 ${
              isLightMode ? 'text-[#061a40]' : 'text-white'
            }`}
          >
            Hello to
          </span>

          <span
            className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#00c2cb] transition-all duration-600 ${
              isLightMode
                ? 'opacity-100 translate-x-0 drop-shadow-[0_2px_15px_rgba(0,194,203,0.35)]'
                : 'opacity-0 -translate-x-8 filter blur-xs'
            }`}
            style={{
              animation: currentStage === 3 ? 'textWhipFocus 0.5s ease-out forwards' : 'none'
            }}
          >
            a new era
          </span>
        </div>
      </div>

      {/* 7. BOTTOM PROCEED BUTTON (When in New Era Studio Mode) */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-4 transition-all duration-700 ${
          isLightMode ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Launch Frontend Studio CTA Button */}
        <button
          onClick={handleProceed}
          className="px-8 py-3.5 rounded-full font-black text-sm sm:text-base flex items-center gap-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white shadow-2xl shadow-cyan-500/35 transition-all hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-cyan-400/20"
        >
          <span>Launch Frontend Studio</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes textWhipFocus {
          0% {
            filter: blur(8px);
            transform: translateX(-20px) scale(0.96);
            opacity: 0.2;
          }
          100% {
            filter: blur(0px);
            transform: translateX(0px) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
