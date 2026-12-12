/*
 * Une lo que hay en este navegador con lo que hay en la nube SIN PERDER NADA. Funciones puras.
 * Listas: se juntan sin repetir (tomates y fichas por id, sesiones por inicio, frases por texto).
 * Objetos: se juntan sus claves (si chocan, gana lo de este navegador, que es lo más reciente).
 */
import { CLAVES } from '../data/config.js';
import { fusionar } from './copia.js';

const POR = { [CLAVES.tomates]: 'id', [CLAVES.fichas]: 'id', [CLAVES.misFrases]: 'texto' };
const esObjeto = (x) => x != null && typeof x === 'object' && !Array.isArray(x);

function generica(local, remoto) {
  if (Array.isArray(local) && Array.isArray(remoto)) return [...new Set([...remoto, ...local])];
  if (esObjeto(local) && esObjeto(remoto)) return { ...remoto, ...local };
  return local ?? remoto;
}

/** El valor final de una clave a partir del local y el remoto (cualquiera puede ser null) */
export function fusionarClave(clave, local, remoto) {
  if (local == null || remoto == null) return local ?? remoto;
  if (POR[clave]) return fusionar(local, remoto, POR[clave]);
  if (clave === CLAVES.conexion) {
    return { activa: local.activa ?? remoto.activa ?? null, sesiones: fusionar(local.sesiones ?? [], remoto.sesiones, 'inicio') };
  }
  if (clave === CLAVES.historico) return (remoto.hasta ?? 0) > (local.hasta ?? 0) ? remoto : local;
  if (clave === CLAVES.cierre) return Math.max(local, remoto);
  if (clave === CLAVES.pomodoro) return local;
  return generica(local, remoto);
}
