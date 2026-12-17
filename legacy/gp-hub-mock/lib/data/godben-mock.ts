// ============================================================
// Mock data for Godben — Corretaje y Asesorías Inmobiliarias
// ============================================================

export type EtapaEmbudo =
  | "Prospecto"
  | "Contactado"
  | "Visita Agendada"
  | "Negociación"
  | "Reservado"
  | "Vendido";

export interface Lead {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  loteInteres: string;
  proyecto: string;
  etapa: EtapaEmbudo;
  driveLink: string;
  fechaContacto: string;
}

export const ETAPA_COLORS: Record<EtapaEmbudo, string> = {
  Prospecto: "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  Contactado: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  "Visita Agendada": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Negociación: "bg-purple-500/15 text-purple-700 dark:text-purple-300",
  Reservado: "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  Vendido: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
};

export const leads: Lead[] = [
  {
    id: "L001",
    nombre: "Carlos Méndez",
    email: "carlos.mendez@email.cl",
    telefono: "+56 9 8123 4567",
    loteInteres: "Lote A-12",
    proyecto: "Chaignal Etapa 1",
    etapa: "Vendido",
    driveLink: "https://drive.google.com/drive/folders/example1",
    fechaContacto: "2025-11-15",
  },
  {
    id: "L002",
    nombre: "María José Pinto",
    email: "mjpinto@email.cl",
    telefono: "+56 9 7654 3210",
    loteInteres: "Lote B-03",
    proyecto: "Chaignal Etapa 2",
    etapa: "Negociación",
    driveLink: "https://drive.google.com/drive/folders/example2",
    fechaContacto: "2026-01-20",
  },
  {
    id: "L003",
    nombre: "Roberto Fuentes",
    email: "r.fuentes@email.cl",
    telefono: "+56 9 6543 2109",
    loteInteres: "Lote C-07",
    proyecto: "Chaignal Etapa 2",
    etapa: "Visita Agendada",
    driveLink: "https://drive.google.com/drive/folders/example3",
    fechaContacto: "2026-02-05",
  },
  {
    id: "L004",
    nombre: "Ana Belén Torres",
    email: "atorres@email.cl",
    telefono: "+56 9 5432 1098",
    loteInteres: "Lote A-05",
    proyecto: "Chaignal Etapa 1",
    etapa: "Reservado",
    driveLink: "https://drive.google.com/drive/folders/example4",
    fechaContacto: "2025-12-10",
  },
  {
    id: "L005",
    nombre: "Sebastián Rivas",
    email: "s.rivas@email.cl",
    telefono: "+56 9 4321 0987",
    loteInteres: "Lote D-01",
    proyecto: "Chaignal Etapa 2",
    etapa: "Prospecto",
    driveLink: "https://drive.google.com/drive/folders/example5",
    fechaContacto: "2026-03-01",
  },
  {
    id: "L006",
    nombre: "Francisca Muñoz",
    email: "fmunoz@email.cl",
    telefono: "+56 9 3210 9876",
    loteInteres: "Lote B-08",
    proyecto: "Chaignal Etapa 1",
    etapa: "Contactado",
    driveLink: "https://drive.google.com/drive/folders/example6",
    fechaContacto: "2026-02-28",
  },
  {
    id: "L007",
    nombre: "Diego Alarcón",
    email: "dalarcon@email.cl",
    telefono: "+56 9 2109 8765",
    loteInteres: "Lote C-15",
    proyecto: "Chaignal Etapa 2",
    etapa: "Vendido",
    driveLink: "https://drive.google.com/drive/folders/example7",
    fechaContacto: "2025-10-22",
  },
  {
    id: "L008",
    nombre: "Valentina Soto",
    email: "v.soto@email.cl",
    telefono: "+56 9 1098 7654",
    loteInteres: "Lote A-20",
    proyecto: "Chaignal Etapa 1",
    etapa: "Negociación",
    driveLink: "https://drive.google.com/drive/folders/example8",
    fechaContacto: "2026-01-15",
  },
  {
    id: "L009",
    nombre: "Ignacio Bravo",
    email: "i.bravo@email.cl",
    telefono: "+56 9 9988 7766",
    loteInteres: "Lote D-10",
    proyecto: "Chaignal Etapa 2",
    etapa: "Visita Agendada",
    driveLink: "https://drive.google.com/drive/folders/example9",
    fechaContacto: "2026-03-05",
  },
  {
    id: "L010",
    nombre: "Camila Herrera",
    email: "c.herrera@email.cl",
    telefono: "+56 9 8877 6655",
    loteInteres: "Lote B-14",
    proyecto: "Chaignal Etapa 1",
    etapa: "Prospecto",
    driveLink: "https://drive.google.com/drive/folders/example10",
    fechaContacto: "2026-03-10",
  },
];
