/* Cierre semanal: cada domingo a las 21:00 se guarda una copia y se limpia lo antiguo. */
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
 * Lo que se queda en el navegador tras el cierre: la semana que se cierra y la nueva.
 * Lo anterior ya está en las copias descargadas.
 */
export function podar(tomates, sesiones, cierre) {
  const desde = +inicioSemana(cierre);
  const reciente = (x) => (x.fin ?? Infinity) >= desde;
  return { tomates: tomates.filter(reciente), sesiones: sesiones.filter(reciente) };
}
