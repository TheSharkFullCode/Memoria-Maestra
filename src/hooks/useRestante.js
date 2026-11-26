import { DURACION } from '../data/config.js';
import { useAhora } from './useAhora.js';

/** Duración total de la fase en la que está el Pomodoro */
export function duracionFase(estado) {
  if (estado.fase === 'descanso') return estado.largo ? DURACION.descansoLargo : DURACION.descanso;
  return DURACION.foco;
}

/** Milisegundos que quedan de la fase actual y el progreso (0 → 1) */
export function useRestante(estado) {
  const ahora = useAhora(1000);
  const total = duracionFase(estado);
  let restante = total;
  if (estado.fase !== 'parado') {
    restante = estado.pausado ? estado.restante : Math.max(0, estado.finEn - ahora);
  }
  return { restante, total, progreso: 1 - restante / total };
}
