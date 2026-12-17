/**
 * Capa de contenido. Hoy: seed local (content/seed/*.json, generado por tools/build_seed.py).
 * F2: se hidrata desde Google Sheets (Apps Script `public.content`) con este mismo shape,
 * usando el seed como respaldo si la API no responde. Los componentes NO leen JSON directo.
 */
import config from "../../content/seed/config.json";
import menu from "../../content/seed/menu.json";
import servicios from "../../content/seed/servicios.json";
import propiedades from "../../content/seed/propiedades.json";
import proyectos from "../../content/seed/proyectos.json";
import zonas from "../../content/seed/zonas.json";
import faq from "../../content/seed/faq.json";
import testimonios from "../../content/seed/testimonios.json";
import noticias from "../../content/seed/noticias.json";
import paginas from "../../content/seed/paginas.json";
import contenido from "../../content/seed/contenido.json";
import empresas from "../../content/seed/empresas.json";
import checklist from "../../content/seed/checklist.json";
import tars from "../../content/seed/tars.json";
import hero from "../../content/seed/hero.json";
import tema from "../../content/seed/tema.json";
import redesDestacadas from "../../content/seed/redes_destacadas.json";
import type { Img } from "./site";

export type Propiedad = Omit<(typeof propiedades)[number], "imagenes"> & {
  imagenes: Img[]; sup_construida_m2?: number; dormitorios?: number; banos?: number; ubicacion_texto?: string; proyecto_id?: string;
};
export type Servicio = Omit<(typeof servicios)[number], "imagen"> & { imagen: Img[] };
export type Noticia = Omit<(typeof noticias)[number], "imagen"> & { imagen: Img[] };

export const cfg = config;
export const menuItems = menu;
export const SERVICIOS = servicios as Servicio[];
export const PROPIEDADES = (propiedades as unknown as Propiedad[]).filter((p) => p.publicada).sort((a, b) => a.orden - b.orden);
export const PROYECTOS = proyectos;
export const ZONAS = zonas;
export const FAQ = faq;
export const TESTIMONIOS = testimonios.filter((t) => t.publicado);
export const NOTICIAS = (noticias as unknown as Noticia[]).filter((n) => n.publicada).sort((a, b) => b.fecha.localeCompare(a.fecha));
export const PAGINAS = paginas;
export const EMPRESAS = empresas;
export const CHECKLIST = checklist;
export const TARS = tars as { id: string; palabras: string[]; respuesta: string; enlaces: { label: string; href: string }[] }[];

/** t("home.hero.titulo") → texto editable desde la hoja `Contenido`. Si falta la clave devuelve la clave (se nota en QA). */
export const t = (clave: keyof typeof contenido | string): string => (contenido as Record<string, string>)[clave] ?? clave;

export const propBySlug = (slug: string) => PROPIEDADES.find((p) => p.slug === slug);
export const servBySlug = (slug: string) => SERVICIOS.find((s) => s.slug === slug);
export const newsBySlug = (slug: string) => NOTICIAS.find((n) => n.slug === slug);

export interface HeroSlide { id: string; orden: number; activo: boolean; imagen: Img; alt: string; lugar: string; foco: string }
export const HERO = (hero as HeroSlide[]).filter((h) => h.activo).sort((a, b) => a.orden - b.orden);
export interface TemaRow { token: string; claro: string; oscuro: string; grupo: string; descripcion: string }
export const TEMA = tema as TemaRow[];
export interface RedDestacada { id: string; orden: number; red: string; modo: "pagina" | "enlace" | "publicacion"; url: string; titulo: string; activo: boolean }
export const REDES_DESTACADAS = (redesDestacadas as RedDestacada[]).filter((r) => r.activo && r.url).sort((a, b) => a.orden - b.orden);
