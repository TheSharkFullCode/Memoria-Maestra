/* Los tesoros de tu carrera: diamantes por horas, el fuego de la racha, tu mejor racha y de dónde salen los puntos. */
import { MIN_DIA_ACTIVO, PUNTOS } from '../data/juego.js';
import { FUEGOS, HORAS_DIAMANTE } from '../data/tesoros.js';
import { minutosPorDia } from './estadisticas.js';
import { DIA_MS, inicioDia } from './fechas.js';

/** Diamantes ganados (1 cada 10 h de foco), horas que faltan para el siguiente y % del camino */
export function diamantes(minutos) {
  const horas = minutos / 60;
  const ganados = Math.floor(horas / HORAS_DIAMANTE + 1e-9);
  const resto = horas - ganados * HORAS_DIAMANTE;
  return { ganados, falta: HORAS_DIAMANTE - resto, porcentaje: (resto / HORAS_DIAMANTE) * 100 };
}

/** El fuego que da una racha: el actual (o null), el siguiente y los días que faltan */
export function fuegoDeRacha(racha, fuegos = FUEGOS) {
  const actual = fuegos.findLast((f) => racha >= f.dias) ?? null;
  const siguiente = fuegos.find((f) => racha < f.dias) ?? null;
  return { actual, siguiente, faltan: siguiente ? siguiente.dias - racha : 0 };
}

/** La racha más larga de tu historia: días seguidos con al menos 5 minutos de foco */
export function mejorRacha(tomates) {
  const dias = [...new Set(tomates.filter((t) => t.fin != null).map((t) => +inicioDia(t.inicio)))].sort((a, b) => a - b);
  const activos = minutosPorDia(tomates, dias.map((d) => new Date(d))).filter((d) => d.total >= MIN_DIA_ACTIVO).map((d) => +d.dia);
  let mejor = 0;
  let actual = 0;
  activos.forEach((d, i) => {
    actual = i > 0 && Math.round((d - activos[i - 1]) / DIA_MS) === 1 ? actual + 1 : 1;
    mejor = Math.max(mejor, actual);
  });
  return mejor;
}

/** Cuántos puntos vienen de cada cosa (las mismas reglas que puntosDe en esfuerzo.js) */
export const desglosePuntos = (e) => ({
  foco: Math.floor(e.minutos / PUNTOS.bloque),
  dias: e.dias * PUNTOS.diaFuego,
  rituales: e.rituales * PUNTOS.ritual,
  copas: e.objetivos * PUNTOS.objetivo,
});
