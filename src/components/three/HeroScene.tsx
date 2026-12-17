"use client";
/**
 * Escena 3D procedural «Hora Azul del Sur» (sin assets): volcán de dos cumbres, lago con shader, cielo con estrellas,
 * luciérnagas y parallax. `progress` (0 noche → 1 amanecer) viene del scroll. Se carga solo en tiers mid/high.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x: number, y: number) => { let a = 0.5, f = 1, s = 0; for (let i = 0; i < 4; i++) { s += a * vnoise(x * f, y * f); f *= 2; a *= 0.5; } return s; };
const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gauss = (x: number, z: number, cx: number, cz: number, h: number, w: number) => h * Math.exp(-(((x - cx) ** 2 + (z - cz) ** 2) / (w * w)));

const NIGHT = { top: "#040D14", mid: "#0B2A3A", hor: "#17465C", fog: "#0e3347", sun: "#8fb8d4", sunI: 1.3, hemiI: 1.15 };
const DAWN = { top: "#2D5C7A", mid: "#E58F5A", hor: "#FFD9A0", fog: "#b8765a", sun: "#ffb067", sunI: 2.2, hemiI: 0.85 };

function Terrain({ seg }: { seg: [number, number] }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(150, 90, seg[0], seg[1]); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color();
    const cLow = new THREE.Color("#0b3a30"), cMid = new THREE.Color("#1d5d49"), cRock = new THREE.Color("#51636b"), cSnow = new THREE.Color("#eaf2f0");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i) - 8;
      const back = sstep(-6, -42, z), sides = sstep(20, 52, Math.abs(x));
      let h = fbm(x * 0.06, z * 0.06) * 5 + back * fbm(x * 0.045 + 9, z * 0.045) * 16 + sides * 9;
      h += gauss(x, z, -9, -40, 25, 13) + gauss(x, z, 11, -42, 29, 14);
      const lake = (1 - sstep(16, 34, Math.abs(x))) * sstep(-24, -6, z); // lago al frente-centro; las cumbres quedan al fondo
      h = h * (1 - lake) - 1.6 * lake;
      pos.setY(i, h);
      const t = Math.min(1, Math.max(0, h / 34));
      if (t < 0.22) c.copy(cLow).lerp(cMid, t / 0.22);
      else if (t < 0.52) c.copy(cMid).lerp(cRock, (t - 0.22) / 0.3);
      else c.copy(cRock).lerp(cSnow, sstep(0.52, 0.72, t + (vnoise(x * 0.3, z * 0.3) - 0.5) * 0.12));
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, [seg]);
  return <mesh geometry={geo} position={[0, 0, 0]}><meshStandardMaterial vertexColors flatShading roughness={0.95} metalness={0} /></mesh>;
}

function Sky({ p }: { p: MutableRefObject<number> }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uP: { value: 0 } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 vD; uniform vec3 uTop,uMid,uHor; uniform float uP;
      void main(){ float h = clamp(vD.y,0.,1.);
        vec3 c = mix(uHor, uMid, smoothstep(0.0,0.28,h)); c = mix(c, uTop, smoothstep(0.22,0.85,h));
        vec3 gp = vD*150.; vec3 g = floor(gp); float r = fract(sin(dot(g,vec3(12.9898,78.233,37.719)))*43758.5453);
        float d = length(fract(gp)-.5); float star = step(0.93,r)*smoothstep(.2,.0,d)*(1.-uP)*smoothstep(0.1,0.45,h); c += vec3(star);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }), []);
  useFrame(() => {
    const k = p.current; const u = mat.uniforms;
    u.uTop.value.set(NIGHT.top).lerp(new THREE.Color(DAWN.top), k); u.uMid.value.set(NIGHT.mid).lerp(new THREE.Color(DAWN.mid), k);
    u.uHor.value.set(NIGHT.hor).lerp(new THREE.Color(DAWN.hor), k); u.uP.value = k;
  });
  return <mesh material={mat} scale={[300, 300, 300]}><sphereGeometry args={[1, 24, 16]} /></mesh>;
}

function Lake({ p }: { p: MutableRefObject<number> }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uT: { value: 0 }, uSky: { value: new THREE.Color() }, uDeep: { value: new THREE.Color("#04141c") }, uSun: { value: 0 } },
    vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",
    fragmentShader: `varying vec3 vW; uniform float uT,uSun; uniform vec3 uSky,uDeep;
      void main(){ vec3 V = normalize(cameraPosition - vW); float f = pow(1.-max(V.y,0.),2.6);
        float rip = sin(vW.x*1.6+uT*.8)*.5 + sin(vW.z*2.2-uT*.6)*.5;
        vec3 c = mix(uDeep, uSky, clamp(f*.9 + rip*.04,0.,1.));
        float sp = smoothstep(.93,1., sin(vW.x*8.+uT*2.1)*sin(vW.z*7.-uT*1.6)) * uSun;
        gl_FragColor = vec4(c + vec3(1.,.82,.6)*sp*.35, .96);
        #include <colorspace_fragment>
      }`,
  }), []);
  useFrame((s) => { const k = p.current; mat.uniforms.uT.value = s.clock.elapsedTime; mat.uniforms.uSky.value.set("#17465C").lerp(new THREE.Color("#f0b57d"), k); mat.uniforms.uSun.value = k; });
  return <mesh material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}><planeGeometry args={[220, 120, 1, 1]} /></mesh>;
}

function Fireflies({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { a[i * 3] = (hash(i, 1) - 0.5) * 70; a[i * 3 + 1] = 0.6 + hash(i, 2) * 9; a[i * 3 + 2] = -6 + hash(i, 3) * 38; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(a, 3)); return g;
  }, [count]);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  }, []);
  useFrame((s) => { if (ref.current) { ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.07) * 0.12; ref.current.position.y = Math.sin(s.clock.elapsedTime * 0.5) * 0.35; } });
  return <points ref={ref} geometry={geo}><pointsMaterial map={tex} alphaTest={0.01} size={0.5} color="#ffd9a0" transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation /></points>;
}

function Rig({ p }: { p: MutableRefObject<number> }) {
  const { camera, scene, pointer } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null); const hemi = useRef<THREE.HemisphereLight>(null);
  useMemo(() => { scene.fog = new THREE.FogExp2(NIGHT.fog, 0.0052); }, [scene]);
  useFrame((_, dt) => {
    const k = p.current;
    const tx = pointer.x * 2.2, tz = 30 - k * 12, ty = 6.2 - k * 2.2;
    camera.position.x += (tx - camera.position.x) * Math.min(1, dt * 2); camera.position.z += (tz - camera.position.z) * Math.min(1, dt * 3); camera.position.y += (ty + pointer.y * 0.8 - camera.position.y) * Math.min(1, dt * 2);
    camera.lookAt(0, 11 + k * 1.0, -30);
    (scene.fog as THREE.FogExp2).color.set(NIGHT.fog).lerp(new THREE.Color(DAWN.fog), k);
    if (sun.current) { sun.current.color.set(NIGHT.sun).lerp(new THREE.Color(DAWN.sun), k); sun.current.intensity = NIGHT.sunI + (DAWN.sunI - NIGHT.sunI) * k; }
    if (hemi.current) hemi.current.intensity = NIGHT.hemiI + (DAWN.hemiI - NIGHT.hemiI) * k;
  });
  return (<>
    <hemisphereLight ref={hemi} args={["#7fa7c0", "#0b2a22", 0.55]} />
    <directionalLight ref={sun} position={[-20, 14, -30]} intensity={0.6} />
  </>);
}

export default function HeroScene({ progress, quality, active, onReady }: { progress: MutableRefObject<number>; quality: "mid" | "high"; active: boolean; onReady: () => void }) {
  const high = quality === "high";
  return (
    <Canvas dpr={high ? [1, 1.75] : [1, 1.25]} frameloop={active ? "always" : "never"} camera={{ fov: 50, near: 0.1, far: 500, position: [0, 6.2, 30] }}
      gl={{ antialias: high, powerPreference: "high-performance", alpha: false }} onCreated={() => onReady()} style={{ position: "absolute", inset: 0 }}>
      <color attach="background" args={["#040D14"]} />
      <Rig p={progress} /><Sky p={progress} />
      <Terrain seg={high ? [130, 80] : [80, 50]} /><Lake p={progress} />
      <Fireflies count={high ? 260 : 110} />
    </Canvas>
  );
}
