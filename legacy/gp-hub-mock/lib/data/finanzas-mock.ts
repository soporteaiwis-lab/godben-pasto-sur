// ============================================================
// Mock data for Finanzas — Flujo de Caja Unificado
// ============================================================

export type TipoTransaccion = "Ingreso" | "Egreso";
export type Empresa = "Godben" | "Pasto Sur";

export interface Transaccion {
  id: string;
  fecha: string;
  tipo: TipoTransaccion;
  concepto: string;
  empresa: Empresa;
  monto: number;
}

export interface Cotizacion {
  id: string;
  cliente: string;
  empresa: Empresa;
  concepto: string;
  monto: number;
  estado: "Pendiente" | "Aprobada" | "Rechazada";
  fechaCreacion: string;
}

export const transacciones: Transaccion[] = [
  { id: "T001", fecha: "2026-03-01", tipo: "Ingreso", concepto: "Comisión venta Lote A-12 — Chaignal E1", empresa: "Godben", monto: 2800000 },
  { id: "T002", fecha: "2026-03-02", tipo: "Ingreso", concepto: "Mantención mensual — Condominio El Bosque", empresa: "Pasto Sur", monto: 450000 },
  { id: "T003", fecha: "2026-03-03", tipo: "Egreso", concepto: "Combustible tractor y camioneta", empresa: "Pasto Sur", monto: 85000 },
  { id: "T004", fecha: "2026-03-04", tipo: "Egreso", concepto: "Publicidad inmobiliaria — Portal Yapo", empresa: "Godben", monto: 120000 },
  { id: "T005", fecha: "2026-03-05", tipo: "Ingreso", concepto: "Corte de pasto — Fundo San Martín", empresa: "Pasto Sur", monto: 380000 },
  { id: "T006", fecha: "2026-03-06", tipo: "Egreso", concepto: "Repuestos desbrozadora Stihl", empresa: "Pasto Sur", monto: 45000 },
  { id: "T007", fecha: "2026-03-07", tipo: "Ingreso", concepto: "Asesoría legal subdivisión parcela", empresa: "Godben", monto: 650000 },
  { id: "T008", fecha: "2026-03-08", tipo: "Egreso", concepto: "Sueldo operario temporada", empresa: "Pasto Sur", monto: 520000 },
  { id: "T009", fecha: "2026-03-09", tipo: "Ingreso", concepto: "Mantención Parcela Vista Volcán", empresa: "Pasto Sur", monto: 280000 },
  { id: "T010", fecha: "2026-03-10", tipo: "Ingreso", concepto: "Comisión venta Lote C-15 — Chaignal E2", empresa: "Godben", monto: 3200000 },
  { id: "T011", fecha: "2026-03-11", tipo: "Egreso", concepto: "Seguro maquinaria anual", empresa: "Pasto Sur", monto: 180000 },
  { id: "T012", fecha: "2026-03-12", tipo: "Ingreso", concepto: "Desmalezado — Parcela La Cascada", empresa: "Pasto Sur", monto: 220000 },
];

export const cotizaciones: Cotizacion[] = [
  { id: "COT001", cliente: "Roberto Fuentes", empresa: "Godben", concepto: "Asesoría compra Lote C-07", monto: 450000, estado: "Pendiente", fechaCreacion: "2026-03-08" },
  { id: "COT002", cliente: "Parcela Familia Reyes", empresa: "Pasto Sur", concepto: "Corte de pasto completo 5.000 m²", monto: 320000, estado: "Pendiente", fechaCreacion: "2026-03-10" },
  { id: "COT003", cliente: "Condominio El Bosque", empresa: "Pasto Sur", concepto: "Mantención integral 8 parcelas", monto: 1200000, estado: "Aprobada", fechaCreacion: "2026-02-25" },
  { id: "COT004", cliente: "Sebastián Rivas", empresa: "Godben", concepto: "Asesoría subdivisión terreno", monto: 780000, estado: "Rechazada", fechaCreacion: "2026-02-20" },
];

// Helper: compute summary stats
export function getFinancialSummary(empresa?: Empresa) {
  const filtered = empresa
    ? transacciones.filter((t) => t.empresa === empresa)
    : transacciones;

  const ingresos = filtered
    .filter((t) => t.tipo === "Ingreso")
    .reduce((sum, t) => sum + t.monto, 0);

  const egresos = filtered
    .filter((t) => t.tipo === "Egreso")
    .reduce((sum, t) => sum + t.monto, 0);

  return { ingresos, egresos, saldo: ingresos - egresos };
}
