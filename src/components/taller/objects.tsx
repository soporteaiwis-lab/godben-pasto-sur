"use client";
/** Objetos 3D procedurales del Taller del Sueño (unidades = metros). Sin assets externos. */
import { useCallback } from "react";
import * as THREE from "three";

export type Kind = "casa" | "piscina" | "estacionamiento" | "quincho" | "casaarbol" | "cerca" | "arbol" | "huerta";
export type Item = { id: string; kind: Kind; x: number; z: number; rot: number; color: string; floors: number };

/** `color`: si el elemento admite pintura · `r`: radio aproximado para mantenerlo dentro de la parcela. */
export const KINDS: Record<Kind, { color: boolean; r: number; def: string }> = {
  casa: { color: true, r: 7, def: "#e8e2d4" }, piscina: { color: true, r: 5, def: "#e8e2d4" }, estacionamiento: { color: true, r: 4, def: "#b5532e" },
  quincho: { color: true, r: 3.5, def: "#8a5a44" }, casaarbol: { color: true, r: 3.5, def: "#c9b79c" }, cerca: { color: true, r: 5, def: "#8a5a44" },
  arbol: { color: false, r: 2.5, def: "#2f6b43" }, huerta: { color: false, r: 3.5, def: "#6b4a34" },
};
export const PALETTE = ["#e8e2d4", "#c9b79c", "#b5532e", "#6b8f71", "#3d6a8a", "#2f3b44", "#d9a441", "#8a5a44"];

const M = ({ c, e, ei = 0, r = 0.9 }: { c: string; e?: string; ei?: number; r?: number }) => <meshStandardMaterial color={c} roughness={r} emissive={e ?? "#000000"} emissiveIntensity={ei} />;

function Casa({ color, floors, night }: { color: string; floors: number; night: boolean }) {
  const h = 3 * floors; const win = night ? "#ffcf80" : "#9fd3ff";
  return (<group>
    <mesh position={[0, h / 2, 0]}><boxGeometry args={[10, h, 7]} /><M c={color} /></mesh>
    <group position={[0, h + 1.2, 0]} scale={[1.36, 1, 0.98]}><mesh rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[5.8, 2.4, 4]} /><M c="#3a3f45" r={0.8} /></mesh></group>
    {Array.from({ length: floors }).map((_, f) => [-2.8, 2.8].map((x) => (
      <mesh key={`${f}${x}`} position={[x, 1.7 + f * 3, 3.52]}><boxGeometry args={[1.8, 1.3, 0.12]} /><M c={win} e={night ? "#ffb84d" : "#000"} ei={night ? 1.6 : 0} r={0.3} /></mesh>)))}
    <mesh position={[0, 1.05, 3.52]}><boxGeometry args={[1.3, 2.1, 0.12]} /><M c="#4a3426" /></mesh>
  </group>);
}
function Piscina({ color, night }: { color: string; night: boolean }) {
  return (<group>
    <mesh position={[0, 0.2, 0]}><boxGeometry args={[8.4, 0.4, 4.4]} /><M c={color} /></mesh>
    <mesh position={[0, 0.42, 0]}><boxGeometry args={[7.4, 0.06, 3.4]} /><M c="#2aa7d8" e={night ? "#4fe0ff" : "#1b7fa8"} ei={night ? 1.4 : 0.25} r={0.1} /></mesh>
  </group>);
}
function Estacionamiento({ color }: { color: string }) {
  return (<group>
    <mesh position={[0, 0.05, 0]}><boxGeometry args={[6, 0.1, 6]} /><M c="#6b7075" /></mesh>
    {[-1.5, 1.5].map((x) => <mesh key={x} position={[x, 0.11, 0]}><boxGeometry args={[0.1, 0.02, 5]} /><M c="#f3f3f3" /></mesh>)}
    <mesh position={[0, 0.75, 0]}><boxGeometry args={[1.8, 0.9, 4.2]} /><M c={color} r={0.35} /></mesh>
    <mesh position={[0, 1.4, -0.2]}><boxGeometry args={[1.6, 0.6, 2.2]} /><M c="#1f2a33" r={0.2} /></mesh>
  </group>);
}
function Quincho({ color, night }: { color: string; night: boolean }) {
  return (<group>
    <mesh position={[0, 0.05, 0]}><boxGeometry args={[5.2, 0.1, 4.4]} /><M c="#9a9387" /></mesh>
    {[[-2.3, -1.9], [2.3, -1.9], [-2.3, 1.9], [2.3, 1.9]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 1.3, z]}><cylinderGeometry args={[0.13, 0.13, 2.6, 8]} /><M c={color} /></mesh>)}
    <mesh position={[0, 2.7, 0]}><boxGeometry args={[5.8, 0.25, 5]} /><M c="#3a3f45" /></mesh>
    <mesh position={[1.4, 0.55, -1.4]}><boxGeometry args={[1.3, 0.9, 0.7]} /><M c="#2b2b2b" e="#ff7a2e" ei={night ? 1.2 : 0.05} /></mesh>
    <mesh position={[-0.6, 0.5, 0.3]}><boxGeometry args={[2, 0.08, 1]} /><M c={color} /></mesh>
  </group>);
}
function CasaArbol({ color, grow, night }: { color: string; grow: number; night: boolean }) {
  return (<group>
    <mesh position={[0, 3.5, 0]}><cylinderGeometry args={[0.45, 0.65, 7, 8]} /><M c="#5a3d2b" /></mesh>
    <group position={[0, 7.4, 0]} scale={grow}><mesh><icosahedronGeometry args={[3.4, 1]} /><M c="#2f6b43" r={1} /></mesh></group>
    <mesh position={[0, 3.9, 0]}><boxGeometry args={[3.2, 0.2, 3.2]} /><M c="#8a5a44" /></mesh>
    <mesh position={[0, 5, 0]}><boxGeometry args={[2.4, 2, 2.4]} /><M c={color} /></mesh>
    <mesh position={[0, 6.4, 0]}><coneGeometry args={[2.1, 1.1, 4]} /><M c="#3a3f45" /></mesh>
    <mesh position={[0, 5, 1.22]}><boxGeometry args={[0.8, 0.8, 0.06]} /><M c="#ffcf80" e="#ffb84d" ei={night ? 1.6 : 0} r={0.3} /></mesh>
  </group>);
}
function Cerca({ color }: { color: string }) {
  return (<group>
    {[-5, -2.5, 0, 2.5, 5].map((x) => <mesh key={x} position={[x, 0.6, 0]}><boxGeometry args={[0.14, 1.2, 0.14]} /><M c={color} /></mesh>)}
    {[0.45, 0.95].map((y) => <mesh key={y} position={[0, y, 0]}><boxGeometry args={[10, 0.08, 0.06]} /><M c={color} /></mesh>)}
  </group>);
}
function Arbol({ grow }: { grow: number }) {
  return (<group scale={grow}>
    <mesh position={[0, 1, 0]}><cylinderGeometry args={[0.22, 0.32, 2, 7]} /><M c="#5a3d2b" /></mesh>
    <mesh position={[0, 3, 0]}><coneGeometry args={[1.7, 3.2, 7]} /><M c="#1f5a3a" r={1} /></mesh>
    <mesh position={[0, 4.6, 0]}><coneGeometry args={[1.2, 2.6, 7]} /><M c="#256b44" r={1} /></mesh>
  </group>);
}
function Huerta() {
  return (<group>
    <mesh position={[0, 0.15, 0]}><boxGeometry args={[6, 0.3, 4]} /><M c="#6b4a34" r={1} /></mesh>
    {Array.from({ length: 12 }).map((_, i) => <mesh key={i} position={[-2.5 + (i % 6) * 1, 0.5, -1 + Math.floor(i / 6) * 2]}><sphereGeometry args={[0.28, 8, 6]} /><M c={i % 3 ? "#4f9a45" : "#d86a3c"} r={1} /></mesh>)}
  </group>);
}

export function ItemMesh({ item, selected, night, grow, onDown }: { item: Item; selected: boolean; night: boolean; grow: number; onDown: (id: string) => void }) {
  const mark = useCallback((g: THREE.Group | null) => { g?.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); }, []);
  const k = item.kind;
  return (
    <group ref={mark} position={[item.x, 0, item.z]} rotation={[0, item.rot, 0]} onPointerDown={(e) => { e.stopPropagation(); onDown(item.id); }}>
      {k === "casa" && <Casa color={item.color} floors={item.floors} night={night} />}
      {k === "piscina" && <Piscina color={item.color} night={night} />}
      {k === "estacionamiento" && <Estacionamiento color={item.color} />}
      {k === "quincho" && <Quincho color={item.color} night={night} />}
      {k === "casaarbol" && <CasaArbol color={item.color} grow={grow} night={night} />}
      {k === "cerca" && <Cerca color={item.color} />}
      {k === "arbol" && <Arbol grow={grow} />}
      {k === "huerta" && <Huerta />}
      {selected && <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[KINDS[k].r, KINDS[k].r + 0.35, 40]} /><meshBasicMaterial color="#F2A65A" transparent opacity={0.9} /></mesh>}
    </group>
  );
}
