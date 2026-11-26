import { DURACION, MIN_GUARDAR, TOMATES_POR_CICLO } from '../data/config.js';
import { cerrarTramo, duracionTomate } from './tramos.js';

/* Cómo termina un tomate: completo (25 min) o parado antes de tiempo. */
/** Fin natural de los 25 min: guarda el tomate completo y empieza el descanso */
export function terminarFoco(e) {
  const guardar = { ...e.tomate, fin: e.finEn, completo: true, nota: '', tramos: cerrarTramo(e.tomate.tramos, e.finEn) };
  const ciclo = e.ciclo + 1;
  const largo = ciclo % TOMATES_POR_CICLO === 0;
  const finEn = e.finEn + (largo ? DURACION.descansoLargo : DURACION.descanso);
  return { estado: { ...e, fase: 'descanso', finEn, ciclo, largo, tomate: null, pendienteNota: guardar.id }, guardar };
}

/** Parar antes de tiempo: se guarda lo trabajado (si pasa de 1 min) pero no cuenta como completo */
export function parar(e, ahora) {
  const reinicio = { ...e, fase: 'parado', pausado: false, finEn: null, restante: DURACION.foco, tomate: null };
  if (e.fase !== 'foco') return { estado: reinicio, guardar: null };
  const tomate = { ...e.tomate, fin: ahora, completo: false, nota: '', tramos: cerrarTramo(e.tomate.tramos, ahora) };
  return { estado: reinicio, guardar: duracionTomate(tomate) >= MIN_GUARDAR ? tomate : null };
}

/** Fin del descanso: el siguiente tomate queda listo para empezar */
export const terminarDescanso = (e) => ({
  ...e,
  fase: 'parado',
  pausado: false,
  finEn: null,
  restante: DURACION.foco,
  largo: false,
});
