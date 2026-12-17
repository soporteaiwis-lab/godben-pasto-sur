/** Convierte filas de la hoja «Tema» en CSS. `html:root` / `html.dark` ganan en especificidad al CSS base. */
import { TEMA, type TemaRow } from "./content";
const ok = (v: string) => /^[#a-zA-Z0-9 ().,%/+-]+$/.test(v) && v.length <= 60; // evita inyectar CSS arbitrario desde la hoja
export function temaCss(rows: TemaRow[] = TEMA): string {
  const claro: string[] = [], oscuro: string[] = [];
  for (const r of rows) {
    if (!/^[a-z0-9-]+$/.test(r.token)) continue;
    if (r.claro && ok(r.claro)) claro.push(`--${r.token}:${r.claro}`);
    if (r.oscuro && ok(r.oscuro)) oscuro.push(`--${r.token}:${r.oscuro}`);
  }
  return `html:root{${claro.join(";")}}html.dark{${oscuro.join(";")}}`;
}
