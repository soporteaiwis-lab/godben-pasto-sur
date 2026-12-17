/** Cliente del backend (Apps Script). F2 lo activa con NEXT_PUBLIC_API_URL. Sin backend → resultado explícito, nunca un «enviado» falso. */
const API = process.env.NEXT_PUBLIC_API_URL ?? "";
export interface ApiRes<T = unknown> { ok: boolean; d?: T; e?: { c: string; m: string } | null }
export const backendConfigured = () => API.length > 0;

export async function api<T = unknown>(a: string, p: unknown = {}, t: string | null = null): Promise<ApiRes<T>> {
  if (!API) return { ok: false, e: { c: "NO_BACKEND", m: "El backend aún no está conectado." } };
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ a, t, p, v: 1 }) });
    return (await r.json()) as ApiRes<T>;
  } catch { return { ok: false, e: { c: "NETWORK", m: "No se pudo conectar. Intenta de nuevo o escríbenos por WhatsApp." } }; }
}
