/* Cierre semanal: cada domingo a las 21:00 se descarga una copia (desde la v2 ya no se borra nada). */
import { CIERRE } from '../data/config.js';
import { inicioSemana, sumarDias } from './fechas.js';

/** El último cierre que ya debería haberse hecho: el domingo más reciente a las 21:00 */
export function ultimoCierre(ahora) {
  const domingo = sumarDias(inicioSemana(ahora), 6);
  domingo.setHours(CIERRE.hora, 0, 0, 0);
  const cierre = +domingo <= ahora ? domingo : sumarDias(domingo, -7);
  return +cierre;
}

/** ¿Falta hacer un cierre? (nunca hecho o el último es anterior al que tocaba) */
export const tocaCierre = (hecho, ahora) => (hecho ?? 0) < ultimoCierre(ahora);

/**
 * Qué hacer al comprobar el cierre: 'nada' (ya hecho), 'marcar' (sin tomates: no hay nada que descargar) o 'descargar'.
 * «leerTomates» solo se llama si toca cerrar (leer todos los tomates cada minuto sería trabajo de más).
 */
export function accionCierre(hecho, ahora, leerTomates) {
  if (!tocaCierre(hecho, ahora)) return 'nada';
  return leerTomates().length > 0 ? 'descargar' : 'marcar';
}
