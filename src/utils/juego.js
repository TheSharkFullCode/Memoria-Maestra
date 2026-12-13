/* El juego de la semana: racha, puntos, niveles y cómo va el día. Funciones puras. */
import { MIN_DIA_ACTIVO, NIVELES } from '../data/juego.js';
import { minutosPorDia } from './estadisticas.js';
import { DIA_MS, inicioDia, sumarDias } from './fechas.js';

const minutosDia = (tomates, dia) => minutosPorDia(tomates, [dia])[0].total;

/** Días seguidos con fuego. Si hoy aún no hay, la racha de ayer sigue viva */
export function rachaActiva(tomates, ahora) {
  let dia = inicioDia(ahora);
  if (minutosDia(tomates, dia) < MIN_DIA_ACTIVO) dia = sumarDias(dia, -1);
  let total = 0;
  while (total < 366 && minutosDia(tomates, dia) >= MIN_DIA_ACTIVO) {
    total += 1;
    dia = sumarDias(dia, -1);
  }
  return total;
}

/** «+1 punto» o «+5 puntos» */
export const textoPuntos = (n) => `+${n} ${n === 1 ? 'punto' : 'puntos'}`;

/** El nivel que da una puntuación, el siguiente y cuánto falta (progreso de 0 a 1) */
export function nivel(puntos) {
  const i = NIVELES.findLastIndex((n) => puntos >= n.desde);
  const actual = NIVELES[i];
  const siguiente = NIVELES[i + 1];
  const progreso = siguiente ? (puntos - actual.desde) / (siguiente.desde - actual.desde) : 1;
  return { ...actual, numero: i + 1, siguiente, faltan: siguiente ? siguiente.desde - puntos : 0, progreso };
}

/** Cómo va hoy frente a la meta del día (tu reto: 2 tomates) */
export function veredictoHoy(minutosHoy, metaDia) {
  if (minutosHoy < 1) return 'vacio';
  return minutosHoy >= metaDia ? 'ganado' : 'camino';
}

/** Una frase distinta cada día y siempre la misma ese día */
export const fraseDelDia = (frases, ahora) => frases[Math.floor(+inicioDia(ahora) / DIA_MS) % frases.length];
