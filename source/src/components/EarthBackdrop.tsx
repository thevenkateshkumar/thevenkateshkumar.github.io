import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SURFACE_TEX_URL = '/assets/earth/nasa_earth_diffuse.jpg';
const NORMAL_TEX_URL = '/assets/earth/nasa_earth_normal.jpg';
const CLOUDS_TEX_URL = '/src/assets/images/earth_clouds_map_1797777652519.jpg';
const FALLBACK_LANDSCAPE = '/src/assets/images/half_earth_landscape_1797777190525.jpg';
const FALLBACK_PORTRAIT = '/src/assets/images/half_earth_portrait_1797777175843.jpg';

const EARTH_RADIUS = 5.35;

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function makeSunFlareTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;

  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.08, 'rgba(255, 250, 240, 0.92)');
  grad.addColorStop(0.2, 'rgba(210, 224, 255, 0.42)');
  grad.addColorStop(0.45, 'rgba(96, 165, 250, 0.14)');
  grad.addColorStop(0.75, 'rgba(30, 64, 175, 0.04)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function computeHalfEarthFraming(width: number, height: number) {
  const aspect = width / Math.max(1, height);
  const isPortrait = aspect < 0.95;

  if (isPortrait) {
    // Mobile portrait: wide glowing Earth horizon spanning edge-to-edge across the lower ~48–50%
    const camDist = THREE.MathUtils.clamp(9.4 / Math.max(0.46, aspect), 12.6, 18.6);
    const halfH = camDist * 0.3443;
    return {
      camDist,
      earthY: -EARTH_RADIUS * 0.96 - halfH * 0.03,
      earthScale: 0.96,
    };
  }

  // Desktop landscape: Half-Earth rises gracefully across the lower ~50% leaving top half open
  const camDist = THREE.MathUtils.clamp(
    11.4 / Math.min(1.45, Math.max(1.0, aspect * 0.85)),
    9.4,
    11.4,
  );
  const halfH = camDist * 0.3443;
  return {
    camDist,
    earthY: -EARTH_RADIUS - halfH * 0.04,
    earthScale: 1.0,
  };
}

export function EarthBackdrop() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02040a);

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      120,
    );

    let framing = computeHalfEarthFraming(window.innerWidth, window.innerHeight);
    camera.position.set(0, 0, framing.camDist);
    camera.lookAt(0, 0, 0);

    const worldGroup = new THREE.Group();
    worldGroup.position.y = framing.earthY;
    worldGroup.scale.setScalar(framing.earthScale);
    scene.add(worldGroup);

    // Load official NASA 3D Earth equirectangular diffuse & normal maps + drifting cloud veil
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.max(1, Math.min(8, renderer.capabilities.getMaxAnisotropy()));

    const surfaceTex = loader.load(SURFACE_TEX_URL);
    surfaceTex.colorSpace = THREE.SRGBColorSpace;
    surfaceTex.wrapS = THREE.RepeatWrapping;
    surfaceTex.anisotropy = maxAniso;

    const normalTex = loader.load(NORMAL_TEX_URL);
    normalTex.colorSpace = THREE.NoColorSpace;
    normalTex.wrapS = THREE.RepeatWrapping;
    normalTex.anisotropy = maxAniso;

    const cloudsTex = loader.load(CLOUDS_TEX_URL);
    cloudsTex.colorSpace = THREE.SRGBColorSpace;
    cloudsTex.wrapS = THREE.RepeatWrapping;
    cloudsTex.anisotropy = maxAniso;

    // Balanced orbital PBR lighting matching NASA's 3D viewer while keeping text crisp
    const sunDir = new THREE.Vector3(0.18, 0.88, 0.44).normalize();
    const sunLight = new THREE.DirectionalLight(0xfffcf5, 2.35);
    sunLight.position.copy(sunDir).multiplyScalar(30);
    scene.add(sunLight);

    const rimFill = new THREE.DirectionalLight(0xdbeafe, 0.65);
    rimFill.position.set(-14, 10, -18);
    scene.add(rimFill);

    const hemiLight = new THREE.HemisphereLight(0xcbe0ff, 0x0b1224, 0.52);
    scene.add(hemiLight);

    // 1. Official NASA Blue Marble rotatable 3D Earth sphere with surface relief normal map
    const earthGeo = new THREE.SphereGeometry(EARTH_RADIUS, 96, 72);
    const earthMat = new THREE.MeshStandardMaterial({
      map: surfaceTex,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughness: 0.78,
      metalness: 0.08,
    });

    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    // Starting longitude centered over the Atlantic / Americas / Europe-Africa horizon
    earthMesh.rotation.y = -2.1;
    earthMesh.rotation.x = 0.24;
    worldGroup.add(earthMesh);

    // 2. Subtle drifting global clouds letting NASA's sharp continents & oceans shine through
    const cloudsGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.008, 72, 54);
    const cloudsMat = new THREE.MeshBasicMaterial({
      map: cloudsTex,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xf8fafc,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat);
    cloudsMesh.rotation.y = -2.0;
    cloudsMesh.rotation.x = 0.24;
    cloudsMesh.renderOrder = 1;
    worldGroup.add(cloudsMesh);

    // 3. Razor-thin INNER pure-white horizon line hugging ONLY the top curve
    const innerGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.006, 96, 72);
    const innerMat = new THREE.ShaderMaterial({
      uniforms: { uSunDir: { value: sunDir } },
      vertexShader: `
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = 1.0 - max(dot(N, V), 0.0);
          float topMask = smoothstep(0.32, 0.92, N.y);
          float rim = pow(fresnel, 18.0);
          vec3 col = vec3(1.0, 0.985, 0.955);
          float alpha = rim * topMask * 0.92;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const innerAtmos = new THREE.Mesh(innerGeo, innerMat);
    innerAtmos.renderOrder = 2;
    worldGroup.add(innerAtmos);

    // 4. Delicate whisper-thin outer atmospheric glow right over the top horizon edge
    const outerGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.042, 96, 72);
    const outerMat = new THREE.ShaderMaterial({
      uniforms: { uSunDir: { value: sunDir } },
      vertexShader: `
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float topMask = smoothstep(0.28, 0.92, N.y);
          float edge = clamp(0.62 - dot(N, V), 0.0, 1.0);
          float intensity = pow(edge, 6.2);
          vec3 col = mix(vec3(0.76, 0.84, 0.94), vec3(1.0, 0.985, 0.955), pow(edge, 1.6));
          float alpha = intensity * topMask * 0.44;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
    const outerAtmos = new THREE.Mesh(outerGeo, outerMat);
    outerAtmos.renderOrder = 3;
    worldGroup.add(outerAtmos);

    // 5. Soft subtle warm-white star orb resting right above the thin top horizon line
    const flareTex = makeSunFlareTexture();
    const flareMat = new THREE.SpriteMaterial({
      map: flareTex,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flare = new THREE.Sprite(flareMat);
    flare.position.set(0, EARTH_RADIUS + 0.34, -0.3);
    flare.scale.set(1.85, 1.85, 1);
    flare.renderOrder = 4;
    worldGroup.add(flare);

    // 6. Crisp deep-space starfield mixing white & sapphire-blue stars
    const starCount = 640;
    const starPos = new Float32Array(starCount * 3);
    const starCols = new Float32Array(starCount * 3);
    const c = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      const r = 24 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const pick = Math.random();
      if (pick < 0.34) c.setHex(0x60a5fa);
      else if (pick < 0.5) c.setHex(0x93c5fd);
      else c.setHex(0xf8fafc);
      starCols[i * 3] = c.r;
      starCols[i * 3 + 1] = c.g;
      starCols[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCols, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    scene.add(stars);

    // Interactive drag-to-rotate with smooth inertia + scroll-linked spin
    let scrollProgress = 0;
    let smoothScroll = 0;
    let isDragging = false;
    let lastPtr = { x: 0, y: 0 };
    let targetDragRotY = 0;
    let targetDragRotX = 0;
    let curDragRotY = 0;
    let curDragRotX = 0;
    let spinAccum = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      framing = computeHalfEarthFraming(w, h);
    };
    window.addEventListener('resize', onResize);

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, select, textarea, [role="dialog"]')) {
        return;
      }
      if (window.scrollY > window.innerHeight * 0.9) return;
      isDragging = true;
      lastPtr = { x: e.clientX, y: e.clientY };
      document.body.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPtr.x;
      const dy = e.clientY - lastPtr.y;
      lastPtr = { x: e.clientX, y: e.clientY };
      targetDragRotY += dx * 0.006;
      targetDragRotX = THREE.MathUtils.clamp(
        targetDragRotX + dy * 0.003,
        -0.45,
        0.55,
      );
    };

    const onPointerUp = () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.cursor = '';
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    const onContextRestored = () => setWebglFallback(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.06, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      smoothScroll = THREE.MathUtils.damp(smoothScroll, scrollProgress, 5.0, dt);
      curDragRotY = THREE.MathUtils.damp(curDragRotY, targetDragRotY, 6.5, dt);
      curDragRotX = THREE.MathUtils.damp(curDragRotX, targetDragRotX, 6.5, dt);

      if (!prefersReducedMotion && !isDragging) {
        spinAccum += dt * 0.055;
      }

      const scrollSpin = smoothScroll * 1.4;
      earthMesh.rotation.y = -2.1 + spinAccum + scrollSpin + curDragRotY;
      earthMesh.rotation.x = 0.24 + smoothScroll * 0.2 + curDragRotX;

      cloudsMesh.rotation.y = -2.0 + spinAccum * 1.24 + scrollSpin + curDragRotY;
      cloudsMesh.rotation.x = earthMesh.rotation.x;

      worldGroup.position.y = THREE.MathUtils.damp(
        worldGroup.position.y,
        framing.earthY + smoothScroll * 1.4,
        4.5,
        dt,
      );
      const s = THREE.MathUtils.damp(
        worldGroup.scale.x,
        framing.earthScale * (1 - smoothScroll * 0.12),
        4.5,
        dt,
      );
      worldGroup.scale.setScalar(s);

      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        framing.camDist + smoothScroll * 1.2,
        4.5,
        dt,
      );

      if (!prefersReducedMotion) {
        stars.rotation.y += dt * 0.008;
      }

      if (scrimRef.current) {
        const opacity = THREE.MathUtils.clamp(smoothScroll * 2.2, 0, 0.62);
        scrimRef.current.style.opacity = opacity.toFixed(3);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      document.body.style.cursor = '';
      earthGeo.dispose();
      earthMat.dispose();
      cloudsGeo.dispose();
      cloudsMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      flareTex.dispose();
      flareMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      surfaceTex.dispose();
      normalTex.dispose();
      cloudsTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#02040A]"
      aria-hidden="true"
    >
      {!webglFallback ? (
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      ) : (
        <picture className="block h-full w-full">
          <source media="(max-width: 767px) and (orientation: portrait)" srcSet={FALLBACK_PORTRAIT} />
          <img
            src={FALLBACK_LANDSCAPE}
            alt="Orbital view of the Earth horizon"
            className="h-full w-full object-cover object-bottom"
          />
        </picture>
      )}

      {/* Subtle top vignette keeping nav & hero typography razor-sharp */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#02040A]/80 via-[#02040A]/25 to-transparent" />

      {/* Progressive readability scrim applied smoothly as user scrolls into content */}
      <div ref={scrimRef} className="absolute inset-0 bg-[#02040A] opacity-0" />
    </div>
  );
}
