import { aMinutos } from './tiempo.js';
import { indiceDia } from './fechas.js';
import { solape, todosLosTramos } from './tramos.js';

const HORA_MS = 3_600_000;

/** Inicio de la hora en punto del instante */
function inicioHora(ts) {
  const d = new Date(ts);
  d.setMinutes(0, 0, 0);
  return +d;
}

/**
 * Matriz 7 × 24 con los minutos de foco por día de la semana (lunes = 0) y hora del día.
 * Un tramo que cruza una hora en punto se reparte entre las dos horas.
 */
export function mapaHoras(tomates, desde, hasta) {
  const mapa = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const tramo of todosLosTramos(tomates)) {
    if (tramo.fin == null) continue;
    for (let h = inicioHora(tramo.inicio); h < tramo.fin; h += HORA_MS) {
      const ms = solape(tramo, Math.max(h, +desde), Math.min(h + HORA_MS, +hasta));
      if (ms > 0) mapa[indiceDia(h)][new Date(h).getHours()] += aMinutos(ms);
    }
  }
  return mapa;
}
