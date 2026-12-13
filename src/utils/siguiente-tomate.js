/* Qué tomate del horario de hoy proponer ahora. Función pura. */
import { minutosDeHora } from './asignaturas.js';

/**
 * El primer tomate sin hacer que aún está en hora (su franja no ha terminado).
 * Si ya pasaron todos, el primero que quedó pendiente, marcado como «atrasado». Null si no falta ninguno.
 */
export function siguienteTomate(bloques, minuto) {
  const pendientes = bloques.filter((b) => b.tipo === 'tomate' && !b.hecho);
  const aTiempo = pendientes.find((b) => minutosDeHora(b.fin) > minuto);
  if (aTiempo) return { ...aTiempo, atrasado: false };
  return pendientes.length > 0 ? { ...pendientes[0], atrasado: true } : null;
}
