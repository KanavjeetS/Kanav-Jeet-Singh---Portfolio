"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CinematicLayer() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect mobile to adjust particle count
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 50 : 250;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 30;

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Particles Geometry creation
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    const warmOrange = new THREE.Color("#FF6B35");
    const softWhite = new THREE.Color("#F5F5F5");

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates in 3D space
      positions[i * 3] = (Math.random() - 0.5) * 60; // X
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60; // Y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60; // Z

      // Warm orange vs soft white distribution (60% white, 40% orange)
      const colorType = Math.random();
      const mixedColor = colorType > 0.6 ? warmOrange : softWhite;
      
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      // Drifting speed multiplier
      speeds[i] = 0.05 + Math.random() * 0.08;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // 4. Material Setup
    // Create a circular particle texture procedurally
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.6,
      map: texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse movement influence
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 4;
      mouseY = -(event.clientY / window.innerHeight - 0.5) * 4;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 5. Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const positionsArray = geometry.attributes.position.array;

      // Animate each particle drifting gently upwards and twisting
      for (let i = 0; i < particleCount; i++) {
        // Upward drift
        positionsArray[i * 3 + 1] += speeds[i] * 0.5;

        // Wave oscillation (X/Z directions)
        positionsArray[i * 3] += Math.sin(elapsedTime * 0.5 + i) * 0.01;
        positionsArray[i * 3 + 2] += Math.cos(elapsedTime * 0.5 + i) * 0.01;

        // Reset if particles go too high
        if (positionsArray[i * 3 + 1] > 30) {
          positionsArray[i * 3 + 1] = -30;
          positionsArray[i * 3] = (Math.random() - 0.5) * 60;
        }
      }

      geometry.attributes.position.needsUpdate = true;

      // Camera responds slightly to mouse coords for 3D depth parallax
      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (mouseY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // 6. Handle Resizing
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    // 7. Cleanup & Resource Disposal
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      // Dispose logic
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0" />;
}
