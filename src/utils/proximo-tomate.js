/* Cuándo toca el siguiente tomate de una asignatura según el horario. Función pura. */
import { minutosDeHora } from './asignaturas.js';
import { indiceDia, NOMBRES_DIAS } from './fechas.js';

/** { cuando: 'hoy' | 'mañana' | 'Lun'…, hora } o null si el horario no la tiene */
export function proximoTomate(horario, asignaturaId, ahora) {
  const fecha = new Date(ahora);
  const minuto = fecha.getHours() * 60 + fecha.getMinutes();
  const hoy = indiceDia(fecha);
  for (let salto = 0; salto < 8; salto += 1) {
    const dia = (hoy + salto) % 7;
    const bloque = horario[dia].find(
      (b) => b.tipo === 'tomate' && b.asignatura === asignaturaId && (salto > 0 || minutosDeHora(b.inicio) > minuto),
    );
    if (bloque) return { cuando: salto === 0 ? 'hoy' : salto === 1 ? 'mañana' : NOMBRES_DIAS[dia], hora: bloque.inicio };
  }
  return null;
}
