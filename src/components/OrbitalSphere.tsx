import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface OrbitalSphereProps {
  className?: string;
}

interface OrbitConfig {
  curve: THREE.CatmullRomCurve3;
  group: THREE.Group;
  lineMaterial: THREE.LineBasicMaterial;
  speedX: number;
  speedY: number;
  speedZ: number;
  baseOpacity: number;
}

interface NodeTrack {
  orbitIndex: number;
  speed: number;
  offset: number;
  size: number;
  phase: number;
}

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform float uMotionScale;
  uniform vec2 uMouse;

  varying float vDepth;

  // 3D wavy flower displacement across all spherical angles (multi-petal wavy corners)
  float orbitalFlowerDisp(vec3 p, float t) {
    float theta = atan(p.y, p.x);
    float phi = acos(clamp(p.z, -1.0, 1.0));

    float petals = sin(7.0 * theta + p.z * 2.4 + t * 0.24) * sin(phi * 3.5);
    float latitudeWave = cos(6.0 * phi - t * 0.20) * sin(phi);
    float organicRipple = sin(p.x * 5.2 + t * 0.28) * cos(p.y * 5.2 - t * 0.22);

    // Subtle cursor-reactive ripple
    float mouseInfluence = dot(p.xy, uMouse) * 0.12;

    return petals * 0.34 + latitudeWave * 0.18 + organicRipple * 0.14 + mouseInfluence;
  }

  void main() {
    vec3 dir = normalize(position);
    float t = uTime * uMotionScale;

    float disp = orbitalFlowerDisp(dir, t);
    vec3 displaced = dir * (1.34 + disp);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.5);
    vDepth = clamp((dist - 3.6) / 4.2, 0.0, 1.0);

    gl_PointSize = uPointSize * uPixelRatio * (4.8 / dist);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform float uOpacity;

  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp micro-dot
    float alpha = smoothstep(0.5, 0.18, d);
    vec3 col = mix(uColorSecondary, uColorPrimary, vDepth);
    float depthFade = mix(1.0, 0.32, vDepth);

    gl_FragColor = vec4(col, alpha * uOpacity * depthFade);
  }
`;

const NODE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMotionScale;

  attribute float aSize;
  attribute float aPhase;

  varying float vPulse;

  void main() {
    float t = uTime * uMotionScale;
    vPulse = 0.88 + 0.12 * sin(t * 1.7 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.5);
    gl_PointSize = aSize * vPulse * uPixelRatio * (5.2 / dist);
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uCoreColor;
  uniform vec3 uGlowColor;
  uniform float uOpacity;

  varying float vPulse;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp bright pinpoint core + defined translucent circular halo disc
    float core = smoothstep(0.14, 0.05, d);
    float haloDisc = smoothstep(0.46, 0.34, d) * 0.36;
    float outerSoft = exp(-d * 4.5) * 0.2;

    float intensity = (core + haloDisc + outerSoft) * vPulse;
    vec3 col = mix(uGlowColor, uCoreColor, clamp(core * 1.2, 0.0, 1.0));

    gl_FragColor = vec4(col, clamp(intensity * uOpacity, 0.0, 1.0));
  }
`;

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function createSmoothOrbitCurve(
  radiusX: number,
  radiusZ: number,
  segments = 96
): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radiusX,
        0,
        Math.sin(angle) * radiusZ
      )
    );
  }
  return new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.5);
}

export function OrbitalSphere({ className = '' }: OrbitalSphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglSupported(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const getIsDark = () => document.documentElement.classList.contains('dark');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    const isMobileViewport = () => window.innerWidth < 768;
    const lowCoreDevice =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;

    const widthSegs = isMobileViewport() || lowCoreDevice ? 68 : 108;
    const heightSegs = isMobileViewport() || lowCoreDevice ? 48 : 76;

    const pixelRatio = isMobileViewport()
      ? Math.min(window.devicePixelRatio || 1, 1.5)
      : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 5.4);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const sphereGroup = new THREE.Group();
    rootGroup.add(sphereGroup);

    // 1. High-density SphereGeometry particle shell (creates curved parallel dot rows on folds)
    const particleGeometry = new THREE.SphereGeometry(1.48, widthSegs, heightSegs);

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPointSize: { value: isMobileViewport() ? 1.35 : 1.5 },
      uMotionScale: { value: prefersReducedMotion ? 0 : 1 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorPrimary: { value: new THREE.Color('#ffffff') },
      uColorSecondary: { value: new THREE.Color('#ffffff') },
      uOpacity: { value: 0.26 },
    };

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particlePoints = new THREE.Points(particleGeometry, particleMaterial);
    sphereGroup.add(particlePoints);

    // 2. Smooth, Delicate Elliptical Orbital Rings (including outer halo rings)
    const orbitSpecs = [
      { rx: 1.95, rz: 1.72, tiltX: 0.42, tiltY: 0.25, tiltZ: 0.35, sx: 0.012, sy: 0.036, sz: 0.008, opacity: 0.22 },
      { rx: 2.08, rz: 1.78, tiltX: -0.68, tiltY: 0.52, tiltZ: -0.22, sx: -0.01, sy: -0.032, sz: 0.011, opacity: 0.2 },
      { rx: 1.88, rz: 2.05, tiltX: 1.05, tiltY: -0.35, tiltZ: 0.62, sx: 0.014, sy: 0.028, sz: -0.01, opacity: 0.2 },
      { rx: 2.18, rz: 1.85, tiltX: -0.25, tiltY: -0.82, tiltZ: 0.88, sx: -0.008, sy: 0.024, sz: 0.013, opacity: 0.16 },
      { rx: 2.02, rz: 2.12, tiltX: 0.78, tiltY: 0.94, tiltZ: -0.54, sx: 0.011, sy: -0.026, sz: -0.012, opacity: 0.18 },
      { rx: 2.26, rz: 2.18, tiltX: -1.18, tiltY: 0.14, tiltZ: 0.44, sx: -0.007, sy: 0.018, sz: 0.009, opacity: 0.15 },
      { rx: 1.82, rz: 1.92, tiltX: 0.15, tiltY: -0.45, tiltZ: -1.05, sx: 0.013, sy: 0.03, sz: -0.008, opacity: 0.19 },
      { rx: 2.32, rz: 2.28, tiltX: 0.35, tiltY: 0.12, tiltZ: -0.18, sx: 0.006, sy: -0.016, sz: 0.007, opacity: 0.14 },
      { rx: 1.96, rz: 1.68, tiltX: -0.88, tiltY: -0.62, tiltZ: 0.28, sx: -0.011, sy: 0.025, sz: -0.01, opacity: 0.17 },
      { rx: 2.14, rz: 1.94, tiltX: 0.62, tiltY: -0.78, tiltZ: -0.64, sx: 0.009, sy: 0.021, sz: 0.012, opacity: 0.16 },
    ];

    const orbits: OrbitConfig[] = [];
    const orbitGeometries: THREE.BufferGeometry[] = [];

    orbitSpecs.forEach((spec) => {
      const curve = createSmoothOrbitCurve(spec.rx, spec.rz);
      const sampledPoints = curve.getPoints(160);
      const lineGeometry = new THREE.BufferGeometry().setFromPoints(sampledPoints);
      orbitGeometries.push(lineGeometry);

      const lineMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const lineLoop = new THREE.LineLoop(lineGeometry, lineMaterial);
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      orbitGroup.add(lineLoop);
      rootGroup.add(orbitGroup);

      orbits.push({
        curve,
        group: orbitGroup,
        lineMaterial,
        speedX: spec.sx,
        speedY: spec.sy,
        speedZ: spec.sz,
        baseOpacity: spec.opacity,
      });
    });

    // 3. Glowing Moving Nodes along Orbital Paths (more visible rotating orbit dots)
    const nodeTracks: NodeTrack[] = [
      { orbitIndex: 0, speed: 0.042, offset: 0.12, size: 22, phase: 0.0 },
      { orbitIndex: 0, speed: 0.042, offset: 0.62, size: 17, phase: 2.1 },
      { orbitIndex: 1, speed: -0.036, offset: 0.28, size: 20, phase: 1.1 },
      { orbitIndex: 2, speed: 0.032, offset: 0.54, size: 24, phase: 3.1 },
      { orbitIndex: 3, speed: -0.029, offset: 0.18, size: 18, phase: 0.7 },
      { orbitIndex: 4, speed: 0.035, offset: 0.76, size: 21, phase: 4.2 },
      { orbitIndex: 5, speed: 0.026, offset: 0.41, size: 26, phase: 2.6 },
      { orbitIndex: 6, speed: -0.038, offset: 0.85, size: 18, phase: 5.0 },
      { orbitIndex: 7, speed: 0.024, offset: 0.08, size: 22, phase: 1.7 },
      { orbitIndex: 8, speed: -0.033, offset: 0.67, size: 19, phase: 3.8 },
      { orbitIndex: 9, speed: 0.030, offset: 0.35, size: 20, phase: 4.9 },
    ];

    const nodePositions = new Float32Array(nodeTracks.length * 3);
    const nodeSizes = new Float32Array(nodeTracks.length);
    const nodePhases = new Float32Array(nodeTracks.length);

    nodeTracks.forEach((track, idx) => {
      nodeSizes[idx] = track.size;
      nodePhases[idx] = track.phase;
    });

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(nodePositions, 3)
    );
    nodeGeometry.setAttribute(
      'aSize',
      new THREE.BufferAttribute(nodeSizes, 1)
    );
    nodeGeometry.setAttribute(
      'aPhase',
      new THREE.BufferAttribute(nodePhases, 1)
    );

    const nodeUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uMotionScale: { value: prefersReducedMotion ? 0 : 1 },
      uCoreColor: { value: new THREE.Color('#ffffff') },
      uGlowColor: { value: new THREE.Color('#ffffff') },
      uOpacity: { value: 0.95 },
    };

    const nodeMaterial = new THREE.ShaderMaterial({
      uniforms: nodeUniforms,
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    rootGroup.add(nodePoints);

    // Theme adaptation (White in dark mode vs Light cream/rose-plum)
    const applyTheme = (isDark: boolean) => {
      if (isDark) {
        particleUniforms.uColorPrimary.value.set('#ffffff');
        particleUniforms.uColorSecondary.value.set('#ffffff');
        particleUniforms.uOpacity.value = 0.24;
        particleMaterial.blending = THREE.AdditiveBlending;

        nodeUniforms.uCoreColor.value.set('#ffffff');
        nodeUniforms.uGlowColor.value.set('#ffffff');
        nodeUniforms.uOpacity.value = 0.95;
        nodeMaterial.blending = THREE.AdditiveBlending;

        orbits.forEach((orbit) => {
          orbit.lineMaterial.color.set('#ffffff');
          orbit.lineMaterial.opacity = orbit.baseOpacity * 0.65;
          orbit.lineMaterial.blending = THREE.AdditiveBlending;
          orbit.lineMaterial.needsUpdate = true;
        });
      } else {
        // Soft, low-contrast rose-plum & muted mauve for cream light mode
        particleUniforms.uColorPrimary.value.set('#8f3d57');
        particleUniforms.uColorSecondary.value.set('#a64f68');
        particleUniforms.uOpacity.value = 0.28;
        particleMaterial.blending = THREE.NormalBlending;

        nodeUniforms.uCoreColor.value.set('#a64f68');
        nodeUniforms.uGlowColor.value.set('#c47d94');
        nodeUniforms.uOpacity.value = 0.65;
        nodeMaterial.blending = THREE.NormalBlending;

        orbits.forEach((orbit) => {
          orbit.lineMaterial.color.set('#a64f68');
          orbit.lineMaterial.opacity = orbit.baseOpacity * 0.65;
          orbit.lineMaterial.blending = THREE.NormalBlending;
          orbit.lineMaterial.needsUpdate = true;
        });
      }
      particleMaterial.needsUpdate = true;
      nodeMaterial.needsUpdate = true;
    };

    applyTheme(getIsDark());

    // Slightly above vertical center inside the full-viewport wrapper
    const basePosition = { x: 0, y: 0.12 };

    const updateLayout = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      const halfHeight =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfWidth = halfHeight * camera.aspect;

      // Adapt scale and vertical position for iPhone SE, portrait phones & short landscape displays
      const isIphoneSE = window.matchMedia(
        '(max-width: 375px) and (max-height: 680px)'
      ).matches;
      const isPortraitMobile = width < height && width < 768;
      const isShortLandscape = height < 520;
      const minHalf = Math.min(halfWidth, halfHeight);
      const divisor = isIphoneSE
        ? 2.55
        : isPortraitMobile
          ? 2.02
          : isShortLandscape
            ? 2.2
            : 2.26;
      const scale = minHalf / divisor;

      basePosition.y = isIphoneSE
        ? 0.02
        : isPortraitMobile
          ? 0.08
          : isShortLandscape
            ? 0.04
            : 0.12;

      orbits.forEach((orbit, idx) => {
        orbit.group.visible = !isIphoneSE || idx < 7;
      });

      rootGroup.scale.setScalar(scale);
      rootGroup.position.set(basePosition.x, basePosition.y, 0);
    };

    updateLayout();

    // Responsive desktop mouse parallax
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (!supportsFinePointer || prefersReducedMotion) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetParallax.x = nx;
      targetParallax.y = ny;
    };

    if (supportsFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    // Visibility & offscreen pausing
    let isInViewport = true;
    let isTabVisible = document.visibilityState === 'visible';
    let animationFrameId: number | null = null;
    let lastTimestamp = performance.now();
    let elapsedTime = 0;

    const tempPoint = new THREE.Vector3();

    const updateScene = (timeSec: number, deltaSec: number) => {
      particleUniforms.uTime.value = timeSec;
      nodeUniforms.uTime.value = timeSec;

      if (!prefersReducedMotion) {
        sphereGroup.rotation.y += deltaSec * 0.045;
        sphereGroup.rotation.x += deltaSec * 0.014;

        orbits.forEach((orbit) => {
          orbit.group.rotation.x += deltaSec * orbit.speedX;
          orbit.group.rotation.y += deltaSec * orbit.speedY;
          orbit.group.rotation.z += deltaSec * orbit.speedZ;
        });

        currentParallax.x += (targetParallax.x - currentParallax.x) * 0.095;
        currentParallax.y += (targetParallax.y - currentParallax.y) * 0.095;
        particleUniforms.uMouse.value.set(currentParallax.x, -currentParallax.y);
        rootGroup.rotation.y = currentParallax.x * 0.52;
        rootGroup.rotation.x = currentParallax.y * 0.38;
        rootGroup.position.x = basePosition.x + currentParallax.x * 0.24;
        rootGroup.position.y = basePosition.y - currentParallax.y * 0.18;
      }

      // Update node positions along their respective orbital curves
      const posAttr = nodeGeometry.getAttribute('position') as THREE.BufferAttribute;
      nodeTracks.forEach((track, idx) => {
        const orbit = orbits[track.orbitIndex];
        const rawT = (track.offset + timeSec * track.speed) % 1;
        const t = rawT < 0 ? rawT + 1 : rawT;
        orbit.curve.getPointAt(t, tempPoint);
        tempPoint.applyEuler(orbit.group.rotation);
        posAttr.setXYZ(idx, tempPoint.x, tempPoint.y, tempPoint.z);
      });
      posAttr.needsUpdate = true;
    };

    const renderSingleFrame = () => {
      updateScene(elapsedTime, 0);
      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      if (!isInViewport || !isTabVisible || prefersReducedMotion) {
        animationFrameId = null;
        return;
      }

      const deltaSec = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      elapsedTime += deltaSec;

      updateScene(elapsedTime, deltaSec);
      renderer.render(scene, camera);

      animationFrameId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderSingleFrame();
        return;
      }
      if (animationFrameId === null && isInViewport && isTabVisible) {
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    // Initial render
    renderSingleFrame();
    startLoop();

    // Observers & listeners
    const resizeObserver = new ResizeObserver(() => {
      updateLayout();
      if (prefersReducedMotion || !isInViewport || !isTabVisible) {
        renderSingleFrame();
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = entry ? entry.isIntersecting : true;
        if (isInViewport && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible && isInViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const themeObserver = new MutationObserver(() => {
      applyTheme(getIsDark());
      if (prefersReducedMotion) {
        renderSingleFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      const scale = prefersReducedMotion ? 0 : 1;
      particleUniforms.uMotionScale.value = scale;
      nodeUniforms.uMotionScale.value = scale;
      if (prefersReducedMotion) {
        stopLoop();
        renderSingleFrame();
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
      if (supportsFinePointer) {
        window.removeEventListener('pointermove', handlePointerMove);
      }

      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      orbitGeometries.forEach((g) => g.dispose());
      orbits.forEach((o) => o.lineMaterial.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden ${className}`}
      >
        <div className="absolute -right-12 -bottom-16 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full border border-accent/15 dark:border-white/20" />
        <div className="absolute -right-4 -bottom-10 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full border border-accent/10 dark:border-white/15 rotate-12" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
