/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useRef, useState, useMemo } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';
import './Lanyard.css';

extend({ MeshLineGeometry, MeshLineMaterial });

// High Resolution Procedural Canvas Texture Generator (1024 x 1440) for ID Card
function createCardCanvas(isBack, role, company, duration, bullets, accent) {
  if (typeof document === 'undefined') return null;
  
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  
  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 1440);
  grad.addColorStop(0, '#0D0D0D');
  grad.addColorStop(1, '#1E1E1E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1440);
  
  // Outer glowing borders
  ctx.strokeStyle = accent;
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 1426);
  
  // Outer border inner line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 960, 1376);

  if (!isBack) {
    // FRONT FACE
    // Header Pass category
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('AI OPERATIONAL CREDENTIALS', 512, 64);
    
    // Top Clip Slot cut-out graphic
    ctx.fillStyle = '#060606';
    ctx.fillRect(432, 110, 160, 32);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(432, 110, 160, 32);

    // Decorative Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(64, 190);
    ctx.lineTo(960, 190);
    ctx.stroke();
    
    // Golden Security Microchip
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(128, 260, 120, 120);
    ctx.strokeStyle = '#8B6508';
    ctx.lineWidth = 4;
    ctx.strokeRect(128, 260, 120, 120);
    // Chip tracks
    ctx.strokeStyle = '#5E4C20';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(158, 260); ctx.lineTo(158, 380);
    ctx.moveTo(188, 260); ctx.lineTo(188, 380);
    ctx.moveTo(218, 260); ctx.lineTo(218, 380);
    ctx.moveTo(128, 290); ctx.lineTo(248, 290);
    ctx.moveTo(128, 320); ctx.lineTo(248, 320);
    ctx.moveTo(128, 350); ctx.lineTo(248, 350);
    ctx.stroke();
    
    // Security Access label
    ctx.fillStyle = accent;
    ctx.font = 'bold 30px "Space Grotesk", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ACCESS PASS', 896, 275);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px "Space Grotesk", sans-serif';
    ctx.fillText('SECURITY LEVEL 5', 896, 325);

    // Dynamic node logo icon
    ctx.strokeStyle = `${accent}18`;
    ctx.lineWidth = 8;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.01)';
    ctx.beginPath();
    ctx.arc(512, 640, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Neural Network mesh drawing
    ctx.fillStyle = accent;
    const nodes = [
      { x: 512, y: 550 }, { x: 410, y: 620 }, { x: 614, y: 620 },
      { x: 450, y: 730 }, { x: 574, y: 730 }
    ];
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y); ctx.lineTo(nodes[1].x, nodes[1].y);
    ctx.moveTo(nodes[0].x, nodes[0].y); ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.moveTo(nodes[1].x, nodes[1].y); ctx.lineTo(nodes[3].x, nodes[3].y);
    ctx.moveTo(nodes[2].x, nodes[2].y); ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.moveTo(nodes[3].x, nodes[3].y); ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.moveTo(nodes[1].x, nodes[1].y); ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.stroke();
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, 12, 0, Math.PI * 2);
      ctx.fill();
    });

    // Dynamic Title split/wrapping
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    
    const words = role.split(' ');
    let line = '';
    let titleLines = [];
    for (let w = 0; w < words.length; w++) {
      let testLine = line + words[w] + ' ';
      if (testLine.length > 20) {
        titleLines.push(line.trim());
        line = words[w] + ' ';
      } else {
        line = testLine;
      }
    }
    titleLines.push(line.trim());

    ctx.font = '900 44px "Space Grotesk", sans-serif';
    if (titleLines.length > 1) {
      ctx.fillText(titleLines[0].toUpperCase(), 512, 850);
      ctx.fillText(titleLines[1].toUpperCase(), 512, 910);
    } else {
      ctx.fillText(titleLines[0].toUpperCase(), 512, 880);
    }
    
    // Company Pass issuer
    ctx.fillStyle = accent;
    ctx.font = 'bold 30px "Space Grotesk", sans-serif';
    ctx.fillText(company, 512, 1000);
    
    // Duration dates
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = 'bold 24px "Space Grotesk", sans-serif';
    ctx.fillText(duration, 512, 1060);
    
    // Simulated Barcode graphic
    ctx.fillStyle = '#e5e5e5';
    const barcodeX = 220;
    const barcodeWidth = 584;
    const barcodeY = 1170;
    const barcodeHeight = 80;
    
    let currX = barcodeX;
    while (currX < barcodeX + barcodeWidth) {
      const w = Math.random() > 0.4 ? 8 : 4;
      ctx.fillRect(currX, barcodeY, w, barcodeHeight);
      currX += w + (Math.random() > 0.4 ? 10 : 4);
    }
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '20px monospace';
    ctx.fillText('AUTH-' + duration.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10).toUpperCase(), 512, 1290);
  } else {
    // BACK FACE
    // Header
    ctx.fillStyle = accent;
    ctx.font = '900 36px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('PROFESSIONAL EXPERIENCE LOGS', 512, 90);
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 170);
    ctx.lineTo(960, 170);
    ctx.stroke();
    
    // Wrap and draw professional bullets with 2x scale crispness
    ctx.textAlign = 'left';
    let currentY = 230;
    
    bullets.forEach(bullet => {
      // Draw list dot
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(90, currentY + 18, 8, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw wrapped bullet sentences
      ctx.fillStyle = '#E5E5E5';
      ctx.font = '500 27px "Inter", sans-serif';
      const words = bullet.split(' ');
      let line = '';
      let textLines = [];
      const maxWidth = 760;
      
      for (let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + ' ';
        let metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          textLines.push(line);
          line = words[n] + ' ';
        } else {
          line = testLine;
        }
      }
      textLines.push(line);
      
      textLines.forEach(l => {
        ctx.fillText(l, 128, currentY);
        currentY += 38;
      });
      currentY += 28;
    });

    // Signature watermark overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.font = 'bold 72px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('KANAV JEET SINGH', 512, 1230);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

export default function Lanyard({
  experienceData,
  transparent = true
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="lanyard-wrapper w-full h-[650px] md:h-[850px] relative overflow-hidden select-none">
      <Canvas
        camera={{ position: [0, 0, 11], fov: 24 }} // Camera positioned twice as close (11 instead of 22) for huge passes
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
        <Physics gravity={[0, -25, 0]} timeStep={isMobile ? 1 / 30 : 1 / 60}>
          {/* Side-by-side Lanyard Experience cards */}
          {experienceData.map((item, idx) => {
            const startX = idx === 0 ? -2.2 : 2.2; // Spacing adjusted from 4.5 to 2.2 for larger centered views
            return (
              <LanyardChain
                key={idx}
                item={item}
                startX={startX}
                isMobile={isMobile}
              />
            );
          })}
        </Physics>
        
        <directionalLight position={[-5, 5, -5]} intensity={1.2} />
        <pointLight position={[0, 8, 2]} intensity={2.5} distance={20} decay={1.5} />
        <pointLight position={[-4, -3, 4]} intensity={2.0} distance={15} decay={2} color="#4FC3F7" />
        <pointLight position={[4, -3, 4]} intensity={2.0} distance={15} decay={2} color="#FF6B35" />
      </Canvas>

      {/* Swipe/Click Instruction Alert overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 border border-white/10 px-4 py-2.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-semibold tracking-wider text-[#F5F5F5]/80 pointer-events-none text-center flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-ping" />
        <span>Tactile 3D Credentials — Grab, spin, and drag cards to inspect professional logs on back</span>
      </div>
    </div>
  );
}

function LanyardChain({ item, startX = 0, isMobile = false }) {
  const bandRef = useRef();
  const fixedNode = useRef();
  const link1 = useRef();
  const link2 = useRef();
  const link3 = useRef();
  const cardNode = useRef();

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);

  const segmentProps = {
    type: 'dynamic',
    canSleep: false,
    colliders: false,
    angularDamping: 3,
    linearDamping: 3
  };

  // Connect rope physical chain with scaled loops for the double size card
  useRopeJoint(fixedNode, link1, [[0, 0, 0], [0, 0, 0], 1.2]);
  useRopeJoint(link1, link2, [[0, 0, 0], [0, 0, 0], 1.2]);
  useRopeJoint(link2, link3, [[0, 0, 0], [0, 0, 0], 1.2]);
  useSphericalJoint(link3, cardNode, [
    [0, 0, 0],
    [0, 2.0, 0] // Spherical joint offset adjusted from 1.2 to 2.0 for the larger card (height 3.6)
  ]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = 'auto');
    }
  }, [hovered, dragged]);

  // Generate Front and Back CanvasTextures for the 3D Box
  const cardTextures = useMemo(() => {
    return {
      front: createCardCanvas(false, item.role, item.company, item.duration, item.bullets, item.accent),
      back: createCardCanvas(true, item.role, item.company, item.duration, item.bullets, item.accent)
    };
  }, [item]);

  // Create Box Geometry face materials
  const cardMaterials = useMemo(() => {
    const sideMat = new THREE.MeshPhysicalMaterial({ color: 0x1c1c1c, roughness: 0.8, metalness: 0.2 });
    return [
      sideMat, // right face
      sideMat, // left face
      sideMat, // top face
      sideMat, // bottom face
      new THREE.MeshPhysicalMaterial({
        map: cardTextures.front,
        roughness: 0.15,
        metalness: 0.7,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
      }), // front face
      new THREE.MeshPhysicalMaterial({
        map: cardTextures.back,
        roughness: 0.15,
        metalness: 0.7,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
      }) // back face
    ];
  }, [cardTextures]);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3()
      ])
  );

  // Band visual repeating lines texture
  const bandTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Draw repeating accent bands
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, 128, 32);
    
    ctx.fillStyle = item.accent;
    ctx.fillRect(10, 0, 15, 32);
    ctx.fillRect(50, 0, 5, 32);
    ctx.fillRect(80, 0, 15, 32);
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(-4, 1);
    return tex;
  }, [item]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [cardNode, link1, link2, link3, fixedNode].forEach(ref => ref.current?.wakeUp());
      cardNode.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z
      });
    }

    if (fixedNode.current) {
      [link1, link2].forEach(ref => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (0 + clampedDistance * (50 - 0))
        );
      });
      curve.points[0].copy(link3.current.translation());
      curve.points[1].copy(link2.current.lerped);
      curve.points[2].copy(link1.current.lerped);
      curve.points[3].copy(fixedNode.current.translation());
      bandRef.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));
      
      // Auto damping cards spinning
      ang.copy(cardNode.current.angvel());
      rot.copy(cardNode.current.rotation());
      cardNode.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.2, z: ang.z });
    }
  });

  return (
    <>
      <group position={[startX, 5.0, 0]}> {/* Anchor position shifted slightly higher */}
        <RigidBody ref={fixedNode} {...segmentProps} type="fixed" />
        <RigidBody position={[0, -0.6, 0]} ref={link1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -1.2, 0]} ref={link2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -1.8, 0]} ref={link3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -3.8, 0]}
          ref={cardNode}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          {/* Scaled pass card collider matching the boxGeometry args of 2.5x3.6 */}
          <CuboidCollider args={[1.25, 1.8, 0.03]} />
          
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={e => {
              e.stopPropagation();
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={e => {
              e.stopPropagation();
              e.target.setPointerCapture(e.pointerId);
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(cardNode.current.translation())));
            }}
          >
            {/* Double sized beveled procedural pass card box */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.5, 3.6, 0.06]} />
              {cardMaterials.map((mat, i) => (
                <primitive object={mat} key={i} attach={`material-${i}`} />
              ))}
            </mesh>

            {/* Top beveled torus clip slot hanger */}
            <mesh position={[0, 1.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.12, 0.024, 8, 24]} />
              <meshPhysicalMaterial metalness={0.9} roughness={0.1} color="#C0C0C0" />
            </mesh>
            
            {/* Outer slot loop clamp cylinder */}
            <mesh position={[0, 1.98, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.16, 12]} />
              <meshPhysicalMaterial metalness={0.9} roughness={0.1} color="#C0C0C0" />
            </mesh>
          </group>
        </RigidBody>
      </group>

      <mesh ref={bandRef}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap={true}
          map={bandTexture}
          repeat={[-4, 1]}
          lineWidth={0.18} // Line width scaled up to match the giant cards
        />
      </mesh>
    </>
  );
}
