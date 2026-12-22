"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  RotateCcw,
  Eye,
  Activity,
  Sliders,
  Maximize2,
  Compass,
  Cpu,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";

type LabModelType = "neural-core" | "hex-mesh" | "drone-agent" | "data-crystal";

export function InteractiveLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeModel, setActiveModel] = useState<LabModelType>("neural-core");
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [rotationSpeed, setRotationSpeed] = useState<number>(1);
  const [particleDensity, setParticleDensity] = useState<"low" | "medium" | "high">("medium");
  const [cameraView, setCameraView] = useState<"perspective" | "top" | "front" | "macro">("perspective");
  const [telemetry, setTelemetry] = useState({
    fps: 60,
    triangles: 1420,
    bandwidth: "84.2 GB/s",
    nodeTemp: "284.1 K",
  });

  // Scene references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const particleSystemRef = useRef<THREE.Points | null>(null);
  const materialsRef = useRef<THREE.Material[]>([]);

  // Interaction tracking
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  // Initialize Three.js scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7);
    cameraRef.current = camera;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 3. Ambient & Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x00e5ff, 2.5, 25);
    cyanLight.position.set(5, 5, 5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0x8b5cf6, 2.5, 25);
    purpleLight.position.set(-5, -5, -3);
    scene.add(purpleLight);

    // 4. Model Group
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // 5. Mouse Drag / Touch Rotation Handlers
    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !modelGroupRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      modelGroupRef.current.rotation.y += deltaX * 0.008;
      modelGroupRef.current.rotation.x += deltaY * 0.008;

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Touch support for mobile devices
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !modelGroupRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
      const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

      modelGroupRef.current.rotation.y += deltaX * 0.01;
      modelGroupRef.current.rotation.x += deltaY * 0.01;

      previousMousePositionRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    domElement.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    // 6. Window Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    // 7. Render Animation Loop
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const currentTime = performance.now();
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Auto rotation if not manually dragging
      if (modelGroupRef.current && !isDraggingRef.current) {
        modelGroupRef.current.rotation.y += 0.005 * rotationSpeed;
        modelGroupRef.current.rotation.x += 0.002 * rotationSpeed;
      }

      // Rotate particle system
      if (particleSystemRef.current) {
        particleSystemRef.current.rotation.y += 0.001 * rotationSpeed;
      }

      // FPS Calculation
      frameCount++;
      if (currentTime - lastFpsUpdate >= 1000) {
        setTelemetry((prev) => ({
          ...prev,
          fps: frameCount,
          nodeTemp: `${(283.5 + Math.random() * 1.5).toFixed(1)} K`,
        }));
        frameCount = 0;
        lastFpsUpdate = currentTime;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      domElement.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", handleResize);

      materialsRef.current.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [rotationSpeed]);

  // Rebuild 3D Model when activeModel or isWireframe or particleDensity changes
  useEffect(() => {
    if (!sceneRef.current || !modelGroupRef.current) return;
    const modelGroup = modelGroupRef.current;

    // Clear existing children
    while (modelGroup.children.length > 0) {
      const child = modelGroup.children[0];
      modelGroup.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }

    materialsRef.current = [];

    // 1. Build Model Geometry based on active selection
    if (activeModel === "neural-core") {
      // Quantum Neural Core
      const outerGeo = new THREE.IcosahedronGeometry(1.7, 1);
      const outerMat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        wireframe: isWireframe,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      modelGroup.add(outerMesh);
      materialsRef.current.push(outerMat);

      const innerGeo = new THREE.DodecahedronGeometry(1.0, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        wireframe: isWireframe,
        metalness: 0.6,
        roughness: 0.3,
        transparent: true,
        opacity: 0.9,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      modelGroup.add(innerMesh);
      materialsRef.current.push(innerMat);

      // Connecting synaptic rings
      const ringGeo = new THREE.TorusGeometry(2.4, 0.03, 16, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.5;
      modelGroup.add(ring);
      materialsRef.current.push(ringMat);

      setTelemetry((prev) => ({ ...prev, triangles: 1240, bandwidth: "92.4 GB/s" }));
    } else if (activeModel === "hex-mesh") {
      // Cybernetic Hex-Grid Mesh
      const cylinderGeo = new THREE.CylinderGeometry(1.8, 1.8, 0.4, 6);
      const hexMat = new THREE.MeshStandardMaterial({
        color: 0x287bff,
        wireframe: isWireframe,
        metalness: 0.9,
        roughness: 0.1,
      });
      const hexMesh = new THREE.Mesh(cylinderGeo, hexMat);
      modelGroup.add(hexMesh);
      materialsRef.current.push(hexMat);

      // Multiple orbiting small hex nodes
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const subGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
        const subMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff });
        const subMesh = new THREE.Mesh(subGeo, subMat);
        subMesh.position.set(Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, 0);
        modelGroup.add(subMesh);
        materialsRef.current.push(subMat);
      }

      setTelemetry((prev) => ({ ...prev, triangles: 864, bandwidth: "114.8 GB/s" }));
    } else if (activeModel === "drone-agent") {
      // Autonomous Swarm Agent (Drone fuselage + rotors)
      const bodyGeo = new THREE.BoxGeometry(1.2, 0.3, 1.2);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        wireframe: isWireframe,
        metalness: 0.9,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      modelGroup.add(body);
      materialsRef.current.push(bodyMat);

      // 4 arms and rotors
      const armPositions = [
        [1.2, 0.1, 1.2],
        [-1.2, 0.1, 1.2],
        [1.2, 0.1, -1.2],
        [-1.2, 0.1, -1.2],
      ];

      armPositions.forEach(([x, y, z]) => {
        const armGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.4);
        const armMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6 });
        const arm = new THREE.Mesh(armGeo, armMat);
        arm.position.set(x / 2, y, z / 2);
        arm.rotation.z = Math.PI / 4;
        modelGroup.add(arm);
        materialsRef.current.push(armMat);

        const rotorGeo = new THREE.TorusGeometry(0.4, 0.02, 8, 32);
        const rotorMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
        const rotor = new THREE.Mesh(rotorGeo, rotorMat);
        rotor.rotation.x = Math.PI / 2;
        rotor.position.set(x, y + 0.1, z);
        modelGroup.add(rotor);
        materialsRef.current.push(rotorMat);
      });

      setTelemetry((prev) => ({ ...prev, triangles: 1680, bandwidth: "68.0 GB/s" }));
    } else if (activeModel === "data-crystal") {
      // Holographic Data Crystal
      const crystalGeo = new THREE.OctahedronGeometry(1.8, 0);
      const crystalMat = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        wireframe: isWireframe,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.85,
      });
      const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
      modelGroup.add(crystalMesh);
      materialsRef.current.push(crystalMat);

      const latticeGeo = new THREE.OctahedronGeometry(2.3, 1);
      const latticeMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
      modelGroup.add(latticeMesh);
      materialsRef.current.push(latticeMat);

      setTelemetry((prev) => ({ ...prev, triangles: 980, bandwidth: "142.5 GB/s" }));
    }

    // 2. Build Particles
    if (particleSystemRef.current) {
      sceneRef.current.remove(particleSystemRef.current);
      particleSystemRef.current.geometry.dispose();
      (particleSystemRef.current.material as THREE.Material).dispose();
      particleSystemRef.current = null;
    }

    const count = particleDensity === "low" ? 150 : particleDensity === "medium" ? 350 : 700;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 3 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const isCyan = Math.random() > 0.4;
      colors[i * 3] = isCyan ? 0 : 0.54;
      colors[i * 3 + 1] = isCyan ? 0.9 : 0.36;
      colors[i * 3 + 2] = isCyan ? 1 : 0.96;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });

    const particles = new THREE.Points(pGeo, pMat);
    sceneRef.current.add(particles);
    particleSystemRef.current = particles;
  }, [activeModel, isWireframe, particleDensity]);

  // Camera preset handler
  const setCameraPreset = (view: "perspective" | "top" | "front" | "macro") => {
    if (!cameraRef.current || !modelGroupRef.current) return;
    setCameraView(view);

    switch (view) {
      case "perspective":
        cameraRef.current.position.set(0, 0, 7);
        cameraRef.current.lookAt(0, 0, 0);
        break;
      case "top":
        cameraRef.current.position.set(0, 8, 0.1);
        cameraRef.current.lookAt(0, 0, 0);
        break;
      case "front":
        cameraRef.current.position.set(0, 0, 6);
        cameraRef.current.lookAt(0, 0, 0);
        break;
      case "macro":
        cameraRef.current.position.set(0, 0, 3.8);
        cameraRef.current.lookAt(0, 0, 0);
        break;
    }
  };

  const resetSimulation = () => {
    if (modelGroupRef.current) {
      modelGroupRef.current.rotation.set(0, 0, 0);
    }
    setCameraPreset("perspective");
    setRotationSpeed(1);
    setIsWireframe(false);
  };

  const modelDescriptions: Record<
    LabModelType,
    { title: string; subtitle: string; desc: string; domain: string }
  > = {
    "neural-core": {
      title: "SYNAPSE-X Neuromorphic Core",
      subtitle: "Sparse Spiking State Representation",
      desc: "Simulates continuous bio-computational synaptic pathways. Designed to study sparse spiking dynamics and low-latency state vector propagation in edge neuromorphic silicon.",
      domain: "Artificial Intelligence & Edge Compute",
    },
    "hex-mesh": {
      title: "Cybernetic Topological Hex-Mesh",
      subtitle: "Tessellated Multi-Node Swarm Fabric",
      desc: "Visualizes decentralized spatial routing matrices where each vertex executes independent gossip-consensus protocols for fault-tolerant telemetry synchronization.",
      domain: "Data Intelligence & P2P Architecture",
    },
    "drone-agent": {
      title: "AETHERIS Autonomous Swarm Node",
      subtitle: "GPS-Denied Aerial Agent Model",
      desc: "Examines 6-DOF kinematics and omnidirectional visual-inertial odometry telemetry channels deployed across cooperative micro-aerial vehicles.",
      domain: "Robotics & Spatial Automation",
    },
    "data-crystal": {
      title: "CRYPTO-PRISM Lattice Core",
      subtitle: "Post-Quantum Geometric Key Lattice",
      desc: "Models multi-dimensional polynomial lattice vectors supporting Module-Lattice Key Encapsulation (ML-KEM) to resist quantum Shor decryption vectors.",
      domain: "Post-Quantum Security & Cryptography",
    },
  };

  return (
    <div className="w-full space-y-6">
      {/* Lab Header Controls Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border-cyan-500/20">
        {/* Model Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "neural-core", label: "Neural Core", icon: Cpu },
              { id: "hex-mesh", label: "Hex Mesh", icon: Layers },
              { id: "drone-agent", label: "Drone Agent", icon: Compass },
              { id: "data-crystal", label: "Data Crystal", icon: Sparkles },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            const isSelected = activeModel === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModel(m.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  isSelected
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-[0_0_12px_rgba(0,229,255,0.25)]"
                    : "text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-800/60 border border-slate-800"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-cyan-400" : "text-slate-400"}`} />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsWireframe(!isWireframe)}
            className={`px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              isWireframe
                ? "bg-purple-600/30 text-purple-300 border border-purple-500/60 shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                : "bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800"
            }`}
            title="Toggle Wireframe Structural Mesh"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isWireframe ? "Wireframe ON" : "Wireframe"}</span>
          </button>

          <button
            onClick={resetSimulation}
            className="px-3 py-2 rounded-xl text-xs font-mono bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800 flex items-center gap-1.5 hover:border-cyan-500/40 transition-colors"
            title="Reset View and Camera Position"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Viewport with HUD Overlays */}
      <div className="relative w-full h-[450px] sm:h-[550px] lg:h-[620px] rounded-3xl overflow-hidden glass-panel border-cyan-500/20 shadow-2xl">
        {/* Three.js Container */}
        <div
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        />

        {/* Top-Left Telemetry HUD */}
        <div className="absolute top-4 left-4 p-3.5 rounded-2xl bg-[#050711]/85 border border-cyan-500/30 backdrop-blur-md font-mono text-xs space-y-1.5 pointer-events-none max-w-[240px]">
          <div className="flex items-center justify-between text-[11px] pb-1 border-b border-cyan-500/20 text-cyan-400 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              HUD Telemetry
            </span>
            <span>{telemetry.fps} FPS</span>
          </div>
          <div className="flex justify-between text-slate-300 text-[11px]">
            <span className="text-slate-400">Polygons:</span>
            <span className="text-cyan-300 font-semibold">{telemetry.triangles}</span>
          </div>
          <div className="flex justify-between text-slate-300 text-[11px]">
            <span className="text-slate-400">Throughput:</span>
            <span className="text-emerald-400 font-semibold">{telemetry.bandwidth}</span>
          </div>
          <div className="flex justify-between text-slate-300 text-[11px]">
            <span className="text-slate-400">Node Temp:</span>
            <span className="text-purple-300 font-semibold">{telemetry.nodeTemp}</span>
          </div>
        </div>

        {/* Top-Right Camera Preset Buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 p-1.5 rounded-2xl bg-[#050711]/85 border border-slate-800 backdrop-blur-md">
          {(
            [
              { id: "perspective", label: "Persp" },
              { id: "front", label: "Front" },
              { id: "top", label: "Top" },
              { id: "macro", label: "Macro" },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              onClick={() => setCameraPreset(v.id)}
              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase transition-all ${
                cameraView === v.id
                  ? "bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-400/50"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Bottom Interaction Guide Pill */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/60 border border-cyan-500/20 backdrop-blur-md text-[11px] font-mono text-slate-300 flex items-center gap-2 pointer-events-none">
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Click & Drag to Orbit 3D Model • Touch Enabled</span>
        </div>

        {/* Bottom-Right Density Control */}
        <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-1.5 p-1.5 rounded-xl bg-black/70 border border-slate-800 backdrop-blur-md text-[10px] font-mono">
          <span className="text-slate-400 px-1.5">Particles:</span>
          {(["low", "medium", "high"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setParticleDensity(d)}
              className={`px-2 py-0.5 rounded uppercase transition-colors ${
                particleDensity === d
                  ? "bg-purple-600/40 text-purple-300 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Information Panel for current 3D node */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 glass-panel rounded-2xl p-6 border-cyan-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-cyan-950/80 text-cyan-400 border border-cyan-800/50 uppercase tracking-wider">
              {modelDescriptions[activeModel].domain}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Lab Simulation Node #NX-3D-{activeModel.toUpperCase()}
            </span>
          </div>

          <h3 className="text-xl font-bold text-white tracking-wide">
            {modelDescriptions[activeModel].title}
          </h3>
          <p className="text-xs font-mono text-cyan-300">
            {modelDescriptions[activeModel].subtitle}
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            {modelDescriptions[activeModel].desc}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border-purple-500/20 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold mb-2 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-purple-400" />
              Dynamic Rotation Speed
            </h4>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="3"
                step="0.2"
                value={rotationSpeed}
                onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <span className="font-mono text-xs text-cyan-300 w-10 text-right">
                {rotationSpeed.toFixed(1)}x
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 leading-normal">
            <p>
              * 3D rendering pipeline powered by Three.js with hardware accelerated WebGL canvas,
              custom vertex buffers, and optimized material shaders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
