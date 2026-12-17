// ============================================================
// Mock data for Pasto Sur — Mantención Integral de Parcelas
// ============================================================

export type EstadoMantencion = "Pendiente" | "En Progreso" | "Completado";
export type EstadoMaquinaria = "Operativa" | "En Mantención" | "Fuera de Servicio";

export interface Mantencion {
  id: string;
  cliente: string;
  ubicacion: string;
  tipoServicio: string;
  fechaProgramada: string;
  estado: EstadoMantencion;
  notas: string;
}

export interface Maquinaria {
  id: string;
  nombre: string;
  modelo: string;
  horasUso: number;
  proximoServicio: string;
  estado: EstadoMaquinaria;
}

export const ESTADO_MANTENCION_COLORS: Record<EstadoMantencion, string> = {
  Pendiente: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "En Progreso": "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  Completado: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
};

export const ESTADO_MAQUINARIA_COLORS: Record<EstadoMaquinaria, string> = {
  Operativa: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  "En Mantención": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "Fuera de Servicio": "bg-red-500/15 text-red-700 dark:text-red-300",
};

export const mantenciones: Mantencion[] = [
  {
    id: "M001",
    cliente: "Parcela Familia Reyes",
    ubicacion: "Panguipulli",
    tipoServicio: "Corte de pasto completo",
    fechaProgramada: "2026-03-15",
    estado: "Pendiente",
    notas: "Terreno de 5.000 m², incluir bordes y cercas.",
  },
  {
    id: "M002",
    cliente: "Parcela Los Arrayanes",
    ubicacion: "Lanco",
    tipoServicio: "Limpieza y desmalezado",
    fechaProgramada: "2026-03-16",
    estado: "Pendiente",
    notas: "Zona con matorrales densos. Usar desbrozadora.",
  },
  {
    id: "M003",
    cliente: "Campo Don Ernesto",
    ubicacion: "Malalhue",
    tipoServicio: "Corte de pasto + poda de árboles",
    fechaProgramada: "2026-03-13",
    estado: "En Progreso",
    notas: "Poda de 8 frutales y corte general del terreno.",
  },
  {
    id: "M004",
    cliente: "Parcela Vista Volcán",
    ubicacion: "Panguipulli",
    tipoServicio: "Preparación de caminos internos",
    fechaProgramada: "2026-03-12",
    estado: "Completado",
    notas: "Camino de acceso de 200 metros. Terminado sin novedades.",
  },
  {
    id: "M005",
    cliente: "Condominio El Bosque",
    ubicacion: "Lanco",
    tipoServicio: "Mantención integral mensual",
    fechaProgramada: "2026-03-18",
    estado: "Pendiente",
    notas: "8 parcelas del condominio. Programar 2 días de trabajo.",
  },
  {
    id: "M006",
    cliente: "Parcela La Cascada",
    ubicacion: "Panguipulli",
    tipoServicio: "Desmalezado + aplicación herbicida",
    fechaProgramada: "2026-03-14",
    estado: "En Progreso",
    notas: "Aplicar herbicida en zona de cercas y linderos.",
  },
  {
    id: "M007",
    cliente: "Fundo San Martín",
    ubicacion: "Malalhue",
    tipoServicio: "Corte de pasto con tractor",
    fechaProgramada: "2026-03-10",
    estado: "Completado",
    notas: "10 hectáreas. Tractor TS142 utilizado por 6 horas.",
  },
];

export const maquinaria: Maquinaria[] = [
  {
    id: "MAQ001",
    nombre: "Tractor de Corte",
    modelo: "Husqvarna TS142",
    horasUso: 342,
    proximoServicio: "2026-04-01",
    estado: "Operativa",
  },
  {
    id: "MAQ002",
    nombre: "Desbrozadora",
    modelo: "Stihl FS 260",
    horasUso: 189,
    proximoServicio: "2026-03-20",
    estado: "Operativa",
  },
  {
    id: "MAQ003",
    nombre: "Motosierra",
    modelo: "Stihl MS 261",
    horasUso: 95,
    proximoServicio: "2026-05-15",
    estado: "Operativa",
  },
  {
    id: "MAQ004",
    nombre: "Sopladora",
    modelo: "Stihl BR 600",
    horasUso: 67,
    proximoServicio: "2026-06-01",
    estado: "Operativa",
  },
  {
    id: "MAQ005",
    nombre: "Cortasetos",
    modelo: "Stihl HS 82",
    horasUso: 210,
    proximoServicio: "2026-03-25",
    estado: "En Mantención",
  },
];
