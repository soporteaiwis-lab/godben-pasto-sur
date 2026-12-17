"use client";
/**
 * Escena 3D procedural «Hora Azul del Sur» (sin assets): volcán de dos cumbres, lago con shader, cielo con estrellas,
 * luciérnagas y parallax. `progress` (0 noche → 1 amanecer) viene del scroll. Se carga solo en tiers mid/high.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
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

const NIGHT = { top: "#040D14", mid: "#0B2A3A", hor: "#17465C", fog: "#0e3347", sun: "#8fb8d4", sunI: 1.5, hemiI: 1.5 };
const DAWN = { top: "#2D5C7A", mid: "#E58F5A", hor: "#FFD9A0", fog: "#b8765a", sun: "#ffb067", sunI: 2.8, hemiI: 1.45 };

/** Altura del terreno en coordenadas de mundo (compartida por malla, bosque y brasas del volcán). */
function lakeMask(x: number, z: number) { return (1 - sstep(16, 34, Math.abs(x))) * sstep(-24, -6, z - 8); }
function heightAt(x: number, wz: number) {
  const z = wz - 8;
  const back = sstep(-6, -42, z), sides = sstep(20, 52, Math.abs(x));
  let h = fbm(x * 0.06, z * 0.06) * 5 + back * fbm(x * 0.045 + 9, z * 0.045) * 16 + sides * 9;
  h += gauss(x, z, -9, -40, 25, 13) + gauss(x, z, 11, -42, 29, 14);
  h += (fbm(x * 0.35, z * 0.35) - 0.5) * 1.1 * (1 + back); // micro-relieve
  const lake = lakeMask(x, wz);
  return h * (1 - lake) - 1.6 * lake;
}
const CRATER = { x: 11, z: -34 };

function Terrain({ seg }: { seg: [number, number] }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(150, 90, seg[0], seg[1]); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color();
    const cLow = new THREE.Color("#0a3329"), cMid = new THREE.Color("#1a5a45"), cGrass = new THREE.Color("#3b6b3a"), cRock = new THREE.Color("#55656c"), cSnow = new THREE.Color("#f3f8f7");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i); const h = heightAt(x, z); pos.setY(i, h);
      const sl = Math.hypot(heightAt(x + 0.8, z) - h, heightAt(x, z + 0.8) - h) / 0.8; // pendiente
      const t = Math.min(1, Math.max(0, h / 34)); const n = vnoise(x * 0.5, z * 0.5);
      if (t < 0.2) c.copy(cLow).lerp(cMid, t / 0.2).lerp(cGrass, n * 0.35);
      else if (t < 0.5) c.copy(cMid).lerp(cRock, (t - 0.2) / 0.3);
      else c.copy(cRock).lerp(cSnow, sstep(0.5, 0.7, t + (n - 0.5) * 0.14 - sl * 0.05));
      c.lerp(cRock, sstep(0.9, 1.7, sl) * 0.55); // roca en pendientes fuertes
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, [seg]);
  return <mesh geometry={geo}><meshStandardMaterial vertexColors roughness={0.92} metalness={0} /></mesh>;
}

/** Bosque nativo instanciado: dos conos por árbol (copa baja y alta), 1 draw call por cada nivel. */
function Forest({ count }: { count: number }) {
  const lo = useRef<THREE.InstancedMesh>(null); const hi = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    if (!lo.current || !hi.current) return;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    while (n < count && tries < count * 14) {
      tries++;
      const x = (hash(tries, 11) - 0.5) * 116, z = -30 + hash(tries, 17) * 54;
      if (z > 20 && Math.abs(x) < 9) continue; // despeja el trayecto de cámara
      const h = heightAt(x, z);
      if (lakeMask(x, z) > 0.04 || h < 0.35 || h > 15.5) continue;
      const sl = Math.hypot(heightAt(x + 0.8, z) - h, heightAt(x, z + 0.8) - h) / 0.8; if (sl > 1.25) continue;
      const k = 0.75 + hash(tries, 23) * 0.9 - h * 0.025; const rot = hash(tries, 29) * 6.28;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      ps.set(x, h + 1.1 * k, z); sc.set(k * 0.85, k, k * 0.85); m.compose(ps, q, sc); lo.current.setMatrixAt(n, m);
      ps.set(x, h + 2.4 * k, z); sc.set(k * 0.62, k * 0.9, k * 0.62); m.compose(ps, q, sc); hi.current.setMatrixAt(n, m);
      col.setHSL(0.36 + hash(tries, 31) * 0.06, 0.45, 0.1 + hash(tries, 37) * 0.07); lo.current.setColorAt(n, col); hi.current.setColorAt(n, col.offsetHSL(0, 0, 0.03));
      n++;
    }
    lo.current.count = hi.current.count = n;
    [lo.current, hi.current].forEach((im) => { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; });
  }, [count]);
  return (<>
    <instancedMesh ref={lo} args={[undefined, undefined, count]} frustumCulled={false}><coneGeometry args={[1.25, 2.6, 6]} /><meshStandardMaterial roughness={1} flatShading /></instancedMesh>
    <instancedMesh ref={hi} args={[undefined, undefined, count]} frustumCulled={false}><coneGeometry args={[0.9, 2.3, 6]} /><meshStandardMaterial roughness={1} flatShading /></instancedMesh>
  </>);
}

const GLSL_NOISE = `float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fbm5(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*nn(p);p*=2.03;a*=.5;}return s;}`;

/** Capa de ruido animada (nubes altas o bruma baja). */
function NoisePlane({ p, y, z, w, d, scale, speed, cut, alpha, night, dawn }: { p: MutableRefObject<number>; y: number; z: number; w: number; d: number; scale: number; speed: number; cut: number; alpha: number; night: string; dawn: string }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(night) }, uSc: { value: scale }, uSp: { value: speed }, uCut: { value: cut }, uA: { value: alpha } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec2 vUv; uniform float uT,uSc,uSp,uCut,uA; uniform vec3 uCol; ${GLSL_NOISE}
      void main(){ float d = fbm5(vUv*uSc + vec2(uT*uSp, uT*uSp*.3)); float m = smoothstep(uCut, uCut+.28, d);
        float e = smoothstep(0.,.22,vUv.x)*smoothstep(1.,.78,vUv.x)*smoothstep(0.,.22,vUv.y)*smoothstep(1.,.78,vUv.y);
        gl_FragColor = vec4(uCol*(.75+.5*d), m*uA*e);
        #include <colorspace_fragment>
      }`,
  }), [night, scale, speed, cut, alpha]);
  const dawnC = useMemo(() => new THREE.Color(dawn), [dawn]); const nightC = useMemo(() => new THREE.Color(night), [night]);
  useFrame((s) => { mat.uniforms.uT.value = s.clock.elapsedTime; (mat.uniforms.uCol.value as THREE.Color).copy(nightC).lerp(dawnC, p.current); });
  return <mesh material={mat} position={[0, y, z]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[w, d]} /></mesh>;
}

/** Brasas del volcán: halo aditivo que respira + luz puntual tenue (solo de noche). */
function Embers({ p }: { p: MutableRefObject<number> }) {
  const light = useRef<THREE.PointLight>(null); const spr = useRef<THREE.Sprite>(null);
  const y = useMemo(() => heightAt(CRATER.x, CRATER.z) + 0.6, []);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,190,110,1)"); g.addColorStop(0.25, "rgba(255,110,40,.5)"); g.addColorStop(1, "rgba(255,80,20,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }, []);
  useFrame((s) => {
    const k = 1 - p.current * 0.85, b = 0.75 + Math.sin(s.clock.elapsedTime * 1.7) * 0.15 + Math.sin(s.clock.elapsedTime * 4.3) * 0.08;
    if (light.current) light.current.intensity = 14 * k * b; if (spr.current) { spr.current.material.opacity = 0.9 * k * b; spr.current.scale.setScalar(7 + b * 1.5); }
  });
  return (<group position={[CRATER.x, y, CRATER.z]}><pointLight ref={light} color="#ff7a30" distance={34} decay={2} />
    <sprite ref={spr}><spriteMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite></group>);
}

function Sky({ p }: { p: MutableRefObject<number> }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uP: { value: 0 }, uSun: { value: new THREE.Vector3() } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 vD; uniform vec3 uTop,uMid,uHor,uSun; uniform float uP;
      void main(){ float h = clamp(vD.y,0.,1.);
        vec3 c = mix(uHor, uMid, smoothstep(0.0,0.28,h)); c = mix(c, uTop, smoothstep(0.22,0.85,h));
        vec3 gp = vD*150.; vec3 g = floor(gp); float r = fract(sin(dot(g,vec3(12.9898,78.233,37.719)))*43758.5453);
        float d = length(fract(gp)-.5); float star = step(0.93,r)*smoothstep(.2,.0,d)*(1.-uP)*smoothstep(0.1,0.45,h); c += vec3(star);
        float sd = max(dot(normalize(vD), uSun), 0.); float vis = smoothstep(0.0,0.35,uP);
        c += vec3(1.,.72,.42)*pow(sd,10.)*.55*vis + vec3(1.,.85,.6)*pow(sd,80.)*.9*vis + vec3(1.,.97,.9)*smoothstep(.9994,.9998,sd)*vis*1.6;
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }), []);
  useFrame(() => {
    const k = p.current; const u = mat.uniforms;
    u.uTop.value.set(NIGHT.top).lerp(new THREE.Color(DAWN.top), k); u.uMid.value.set(NIGHT.mid).lerp(new THREE.Color(DAWN.mid), k);
    u.uHor.value.set(NIGHT.hor).lerp(new THREE.Color(DAWN.hor), k); u.uP.value = k; u.uSun.value.set(-0.3, -0.04 + k * 0.17, -1).normalize();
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
        float tr = exp(-pow((vW.x + 16.)*.09, 2.)); float gl = smoothstep(.55,1., sin(vW.x*9.+uT*2.1+sin(vW.z*1.3+uT*.3)*3.)*sin(vW.z*6.-uT*1.6+sin(vW.x*.9)*3.)*.5+.5) * (.25 + tr*1.3) * uSun;
        c += vec3(1.,.74,.45)*tr*uSun*.28*smoothstep(-40.,10.,vW.z);
        gl_FragColor = vec4(c + vec3(1.,.82,.6)*gl*.5, .97);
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
    <hemisphereLight ref={hemi} args={["#9db9cf", "#17352c", 0.55]} />
    <directionalLight position={[28, 20, 40]} intensity={0.55} color="#a9c7e0" />
    <directionalLight ref={sun} position={[-30, 10, -48]} intensity={0.6} />
  </>);
}

export default function HeroScene({ progress, quality, active, onReady }: { progress: MutableRefObject<number>; quality: "mid" | "high"; active: boolean; onReady: () => void }) {
  const high = quality === "high";
  return (
    <Canvas dpr={high ? [1, 1.75] : [1, 1.25]} frameloop={active ? "always" : "never"} camera={{ fov: 50, near: 0.1, far: 500, position: [0, 6.2, 30] }}
      gl={{ antialias: high, powerPreference: "high-performance", alpha: false }} onCreated={() => onReady()} style={{ position: "absolute", inset: 0 }}>
      <color attach="background" args={["#040D14"]} />
      <Rig p={progress} /><Sky p={progress} />
      <Terrain seg={high ? [170, 100] : [100, 60]} /><Lake p={progress} />
      <Forest count={high ? 1900 : 750} /><Embers p={progress} />
      <NoisePlane p={progress} y={46} z={-70} w={420} d={220} scale={3.2} speed={0.004} cut={0.46} alpha={0.55} night="#16384c" dawn="#f3b88a" />
      {high && <NoisePlane p={progress} y={58} z={-90} w={460} d={220} scale={5} speed={0.007} cut={0.5} alpha={0.35} night="#0d2a3b" dawn="#ffd3a6" />}
      <NoisePlane p={progress} y={0.9} z={-2} w={150} d={70} scale={4.5} speed={0.012} cut={0.5} alpha={0.28} night="#2b5a70" dawn="#ffc79a" />
      <Fireflies count={high ? 260 : 110} />
      {high && <EffectComposer multisampling={0}><Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.82} luminanceSmoothing={0.2} /><Vignette eskil={false} offset={0.25} darkness={0.55} /></EffectComposer>}
    </Canvas>
  );
}
