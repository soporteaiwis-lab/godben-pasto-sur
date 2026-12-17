"use client";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ItemMesh, KINDS, type Item } from "./objects";

export type Moment = "dia" | "tarde" | "noche";
export type View = "aerea" | "pie";
const H = 35; // semilado de la parcela (≈ 70×70 m, 5.000 m²)
const hash = (i: number, s: number) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

const MOM: Record<Moment, { bg: string; hemiS: string; hemiG: string; hemi: number; sun: string; sunI: number; pos: [number, number, number] }> = {
  dia: { bg: "#8ec9f0", hemiS: "#cfe8ff", hemiG: "#5b7a4b", hemi: 1.0, sun: "#fff1d6", sunI: 2.2, pos: [40, 60, 25] },
  tarde: { bg: "#f0a46a", hemiS: "#ffc9a0", hemiG: "#4a4a3a", hemi: 0.75, sun: "#ff9f4a", sunI: 2.4, pos: [-60, 16, 30] },
  noche: { bg: "#0a1a2a", hemiS: "#6f8fb8", hemiG: "#0a1a14", hemi: 0.7, sun: "#8fb4ff", sunI: 0.6, pos: [30, 50, -30] },
};
const GREY = new THREE.Color("#6d7a85");

function Atmosphere({ moment, rain }: { moment: Moment; rain: boolean }) {
  const { scene } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null); const hemi = useRef<THREE.HemisphereLight>(null);
  const tmp = useMemo(() => ({ c: new THREE.Color(), v: new THREE.Vector3() }), []);
  useMemo(() => { scene.background = new THREE.Color(MOM.dia.bg); scene.fog = new THREE.Fog(MOM.dia.bg, 90, 330); }, [scene]);
  useFrame((_, dt) => {
    const m = MOM[moment], k = Math.min(1, dt * 3), bg = scene.background as THREE.Color, fog = scene.fog as THREE.Fog;
    tmp.c.set(m.bg); if (rain) tmp.c.lerp(GREY, 0.5);
    bg.lerp(tmp.c, k); fog.color.copy(bg); fog.near += ((rain ? 35 : 90) - fog.near) * k; fog.far += ((rain ? 170 : 330) - fog.far) * k;
    if (sun.current) { sun.current.color.lerp(tmp.c.set(m.sun), k); sun.current.intensity += (m.sunI * (rain ? 0.45 : 1) - sun.current.intensity) * k; sun.current.position.lerp(tmp.v.set(...m.pos), k); }
    if (hemi.current) { hemi.current.color.lerp(tmp.c.set(m.hemiS), k); hemi.current.groundColor.lerp(tmp.c.set(m.hemiG), k); hemi.current.intensity += (m.hemi * (rain ? 0.8 : 1) - hemi.current.intensity) * k; }
  });
  return (<>
    <hemisphereLight ref={hemi} args={["#cfe8ff", "#5b7a4b", 1]} />
    <directionalLight ref={sun} position={[40, 60, 25]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-55} shadow-camera-right={55} shadow-camera-top={55} shadow-camera-bottom={-55} shadow-camera-near={1} shadow-camera-far={180} shadow-bias={-0.0004} />
  </>);
}

function Rain({ on }: { on: boolean }) {
  const N = 900; const ref = useRef<THREE.LineSegments>(null);
  const pos = useMemo(() => { const a = new Float32Array(N * 6); for (let i = 0; i < N; i++) { const x = (hash(i, 1) - 0.5) * 110, y = hash(i, 2) * 45, z = (hash(i, 3) - 0.5) * 110; a.set([x, y, z, x, y - 1.4, z], i * 6); } return a; }, []);
  useFrame((_, dt) => {
    if (!on || !ref.current) return; const a = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < N; i++) { let y = a[i * 6 + 1] - dt * 38; if (y < 0) y += 45; a[i * 6 + 1] = y; a[i * 6 + 4] = y - 1.4; }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return <lineSegments ref={ref} visible={on} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry><lineBasicMaterial color="#a9c4d8" transparent opacity={0.45} /></lineSegments>;
}

function Land() {
  return (<group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow><planeGeometry args={[700, 700]} /><meshStandardMaterial color="#3b6538" roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><planeGeometry args={[H * 2, H * 2]} /><meshStandardMaterial color="#5d8f4a" roughness={1} /></mesh>
    {[[-H, -H], [H, -H], [-H, H], [H, H]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 1, z]}><cylinderGeometry args={[0.15, 0.15, 2, 6]} /><meshStandardMaterial color="#F2A65A" emissive="#F2A65A" emissiveIntensity={0.4} /></mesh>)}
    {[[0, -H, H * 2, 0.25], [0, H, H * 2, 0.25]].map(([x, z, w, d]) => <mesh key={`h${z}`} position={[x, 0.04, z]}><boxGeometry args={[w, 0.05, d]} /><meshBasicMaterial color="#F2A65A" /></mesh>)}
    {[[-H, 0], [H, 0]].map(([x, z]) => <mesh key={`v${x}`} position={[x, 0.04, z]}><boxGeometry args={[0.25, 0.05, H * 2]} /><meshBasicMaterial color="#F2A65A" /></mesh>)}
    {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2 + hash(i, 5), r = 150 + hash(i, 6) * 40, s = 28 + hash(i, 7) * 40;
      return <mesh key={i} position={[Math.cos(a) * r, s * 0.45, Math.sin(a) * r]}><coneGeometry args={[s * 0.85, s, 6]} /><meshStandardMaterial color={i % 4 ? "#24503a" : "#51636b"} roughness={1} flatShading /></mesh>; })}
  </group>);
}

function Rig({ view }: { view: View }) {
  const controls = useThree((s) => s.controls) as { target: THREE.Vector3; update: () => void } | null; const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera; const size = useThree((s) => s.size);
  // En pantallas angostas el panel inferior tapa la parcela: se desplaza la proyección para centrarla en la zona libre.
  useEffect(() => {
    if (size.width < 1024) camera.setViewOffset(size.width, size.height, 0, size.height * 0.17, size.width, size.height); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }, [size, camera]);
  useEffect(() => {
    if (!controls) return;
    if (view === "aerea") { camera.position.set(46, 44, 58); controls.target.set(0, 0, 0); } else { camera.position.set(0, 1.7, 52); controls.target.set(0, 3, 0); }
    controls.update();
  }, [view, controls, camera]);
  return null;
}
function Exporter({ reg }: { reg: (f: () => string) => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => { reg(() => { gl.render(scene, camera); return gl.domElement.toDataURL("image/png"); }); }, [gl, scene, camera, reg]);
  return null;
}

type Props = {
  items: Item[]; selectedId: string | null; moment: Moment; rain: boolean; years: number; view: View; dragId: string | null;
  onSelect: (id: string | null) => void; onItemDown: (id: string) => void; onMove: (id: string, x: number, z: number) => void; onDrop: () => void; reg: (f: () => string) => void;
};
export default function TallerScene(p: Props) {
  const grow = 0.55 + Math.min(20, p.years) * 0.045;
  const snap = (v: number, r: number) => Math.max(-H + r * 0.4, Math.min(H - r * 0.4, Math.round(v * 2) / 2));
  const move = (e: ThreeEvent<PointerEvent>) => {
    if (!p.dragId) return; const it = p.items.find((i) => i.id === p.dragId); if (!it) return; e.stopPropagation();
    const r = KINDS[it.kind].r; p.onMove(it.id, snap(e.point.x, r), snap(e.point.z, r));
  };
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ fov: 50, near: 0.3, far: 900, position: [52, 38, 62] }} gl={{ preserveDrawingBuffer: true, antialias: true }} style={{ position: "absolute", inset: 0, touchAction: "none" }}>
      <Atmosphere moment={p.moment} rain={p.rain} /><Rain on={p.rain} /><Land />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} visible={false} onPointerMove={move} onPointerUp={p.onDrop} onClick={() => p.onSelect(null)}><planeGeometry args={[400, 400]} /></mesh>
      {p.items.map((it) => <ItemMesh key={it.id} item={it} selected={it.id === p.selectedId} night={p.moment === "noche"} grow={grow} onDown={p.onItemDown} />)}
      <OrbitControls makeDefault enabled={!p.dragId} enableDamping dampingFactor={0.1} maxPolarAngle={Math.PI / 2 - 0.03} minDistance={6} maxDistance={150} />
      <Rig view={p.view} /><Exporter reg={p.reg} />
    </Canvas>
  );
}
