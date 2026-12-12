/* La sesión de Supabase guardada en este navegador, y un token siempre válido (lo renueva si caduca). */
import { NUBE } from '../data/nube.js';
import { guardar, leer } from './almacen.js';
import { refrescar } from './nube-api.js';

export const leerSesion = () => leer(NUBE.claveSesion, null);

export function guardarSesion(sesion) {
  if (sesion) return guardar(NUBE.claveSesion, sesion);
  try {
    localStorage.removeItem(NUBE.claveSesion);
  } catch {
    // Sin permiso: no pasa nada.
  }
}

let renovando = null;

/** El token para hablar con Supabase. Si le queda menos de 1 minuto, lo renueva (una sola vez a la vez) */
export async function tokenValido() {
  const sesion = leerSesion();
  if (!sesion) throw Object.assign(new Error('No has entrado'), { estado: 401 });
  if (sesion.caduca - 60_000 > Date.now()) return sesion.token;
  renovando ??= refrescar(sesion)
    .then((nueva) => (guardarSesion(nueva), nueva))
    .finally(() => {
      renovando = null;
    });
  return (await renovando).token;
}
