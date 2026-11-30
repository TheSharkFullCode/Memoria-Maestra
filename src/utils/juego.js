/* El juego de la semana: racha, puntos, niveles y cómo va el día. Funciones puras. */
import { MIN_DIA_ACTIVO, NIVELES, PUNTOS } from '../data/juego.js';
import { minutosPorDia } from './estadisticas.js';
import { DIA_MS, diasSemana, inicioDia, sumarDias } from './fechas.js';

const minutosDia = (tomates, dia) => minutosPorDia(tomates, [dia])[0].total;

/** Los 7 días de la semana: fuego (con foco), triste (pasó sin foco), hoy (aún sin foco) o futuro */
export function diasRacha(tomates, lunes, ahora) {
  const hoy = +inicioDia(ahora);
  return minutosPorDia(tomates, diasSemana(lunes)).map(({ dia, total }) => {
    if (total >= MIN_DIA_ACTIVO) return { dia, minutos: total, estado: 'fuego' };
    const estado = +dia < hoy ? 'triste' : +dia === hoy ? 'hoy' : 'futuro';
    return { dia, minutos: total, estado };
  });
}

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

/** Puntos de la semana según las reglas de data/juego.js */
export const puntosSemana = ({ minutos, completos, cumplidos, racha, rituales = 0 }) =>
  Math.round(minutos * PUNTOS.minuto + completos * PUNTOS.tomate + cumplidos * PUNTOS.objetivo + (racha * PUNTOS.diaRacha + rituales * PUNTOS.ritual));

/** El nivel que da una puntuación, el siguiente y cuánto falta (progreso de 0 a 1) */
export function nivel(puntos) {
  const i = NIVELES.findLastIndex((n) => puntos >= n.desde);
  const actual = NIVELES[i];
  const siguiente = NIVELES[i + 1];
  const progreso = siguiente ? (puntos - actual.desde) / (siguiente.desde - actual.desde) : 1;
  return { ...actual, numero: i + 1, siguiente, faltan: siguiente ? siguiente.desde - puntos : 0, progreso };
}

/** Cómo va hoy frente a la meta del día (los objetivos de la semana repartidos en 7 días) */
export function veredictoHoy(minutosHoy, metaDia) {
  if (minutosHoy < 1) return 'vacio';
  return minutosHoy >= metaDia ? 'ganado' : 'camino';
}

/** Una frase distinta cada día y siempre la misma ese día */
export const fraseDelDia = (frases, ahora) => frases[Math.floor(+inicioDia(ahora) / DIA_MS) % frases.length];
