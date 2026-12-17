/** Sesión del backend SOLO en memoria (se pierde al recargar: más seguro y sin rastro en el equipo). Compartida entre portal y pizarra durante la navegación. */
let token: string | null = null; let usuario = ""; let demo = false;
export const session = {
  get: () => ({ token, usuario, demo }),
  set: (t: string, u: string, d: boolean) => { token = t; usuario = u; demo = d; },
  clear: () => { token = null; usuario = ""; demo = false; },
};
