/* Las frases que acompañan a las cifras de la semana. Funciones puras. */
import { formatearDecimal } from './tiempo.js';

const tomates = (n) => `${formatearDecimal(n)} ${n === 1 ? 'tomate' : 'tomates'}`;

/** Tomates con un decimal, siempre hacia abajo (6,96 → «6,9»): nunca se enseña una meta que aún no se ha cumplido */
export const cifraTomates = (n) => formatearDecimal(Math.floor(n * 10 + 1e-9) / 10);

/** «1 punto» · «5 puntos» */
export const textoPuntosFaltan = (n) => `${n} ${n === 1 ? 'punto' : 'puntos'}`;

/** Cómo va la semana frente a su meta real (mínimo y reto). «actual» = la semana aún no ha terminado */
export function textoMeta({ tomates: hechos, meta }, actual) {
  if (hechos >= meta.reto) return 'Reto de la semana cumplido.';
  if (hechos >= meta.minimo) return `Mínimo cumplido. El reto está en ${meta.reto}.`;
  const faltan = Math.ceil(meta.minimo - hechos);
  if (!actual) return `Faltaron ${tomates(faltan)} para el mínimo.`;
  return `Te ${faltan === 1 ? 'falta' : 'faltan'} ${tomates(faltan)} para el mínimo de la semana.`;
}

/** «+1,2 tomates más que la semana anterior» (se ignoran diferencias de menos de 0,05) */
export function textoDiferencia(diferencia) {
  const redondeo = Math.round(Math.abs(diferencia) * 10) / 10;
  if (redondeo === 0) return 'Igual que la semana anterior';
  return diferencia > 0 ? `+${tomates(redondeo)} más que la semana anterior` : `${tomates(redondeo)} menos que la semana anterior`;
}

/** Hoy · Ayer · Hace N días · Aún sin empezar */
export function textoUltimaVez(dias) {
  if (dias == null) return 'Aún sin empezar';
  if (dias === 0) return 'Hoy';
  return dias === 1 ? 'Ayer' : `Hace ${dias} días`;
}
