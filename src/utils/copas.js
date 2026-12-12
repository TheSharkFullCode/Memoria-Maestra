/* Copas acumuladas por modo (no vuelven a 0 nunca): cuáles tienes, la siguiente y cuánto te falta. Funciones puras. */
import { MIN_POR_TOMATE } from '../data/config.js';
import { COPAS } from '../data/juego.js';
import { minutosPorModo } from './estadisticas.js';

const FIN = 8.64e15;

/** Las copas de un modo según sus tomates acumulados (puede tener decimales: minutos / 25) */
export function copasDeModo(tomates, niveles = COPAS) {
  const ganadas = niveles.filter((n) => tomates >= n.tomates);
  const siguiente = niveles.find((n) => tomates < n.tomates) ?? null;
  const desde = ganadas.at(-1)?.tomates ?? 0;
  const falta = siguiente ? siguiente.tomates - tomates : 0;
  const porcentaje = siguiente ? ((tomates - desde) / (siguiente.tomates - desde)) * 100 : 100;
  return { tomates, ganadas, actual: ganadas.at(-1) ?? null, siguiente, falta, faltaMinutos: falta * MIN_POR_TOMATE, porcentaje };
}

/** Todas las copas con TODOS tus tomates hasta «hasta»: [{ modo, ganadas, siguiente, falta… }] */
export function copasAcumuladas(modos, tomates, hasta = FIN) {
  const minutos = minutosPorModo(tomates, 0, hasta);
  return modos.map((modo) => ({ modo, ...copasDeModo((minutos[modo.id] ?? 0) / MIN_POR_TOMATE) }));
}

export const contarCopas = (copas) => copas.reduce((n, c) => n + c.ganadas.length, 0);

/** Cuántas copas se ganaron entre dos instantes (para los puntos de la semana y de tu carrera) */
export const copasEntre = (modos, tomates, desde, hasta) =>
  contarCopas(copasAcumuladas(modos, tomates, hasta)) - contarCopas(copasAcumuladas(modos, tomates, desde));

/** La copa más cerca de ganarse (la que menos tomates necesita) */
export const copaMasCerca = (copas) =>
  copas.filter((c) => c.siguiente).reduce((mejor, c) => (!mejor || c.falta < mejor.falta ? c : mejor), null);
