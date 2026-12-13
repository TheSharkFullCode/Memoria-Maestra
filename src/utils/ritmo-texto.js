/* La frase de «Ahora te toca»: cuánto hace falta al día para cumplir, sin pedir nunca más de lo que puedes. */
import { META_DIA } from '../data/juego.js';

const tomates = (n) => `${n} ${n === 1 ? 'tomate' : 'tomates'}`;

/** Texto con el ritmo para cumplir un objetivo semanal ({ hechos, objetivo }) en los días que quedan */
export function textoRitmo({ hechos, objetivo }, diasRestantes) {
  const faltan = Math.max(0, objetivo - hechos);
  if (faltan === 0) return 'Objetivo de la semana cumplido.';
  const dias = Math.max(1, diasRestantes);
  const porDia = Math.ceil(faltan / dias);
  if (porDia > META_DIA.reto) {
    return `Esta semana ya no da para todo: con ${META_DIA.minimo} o ${META_DIA.reto} tomates al día vas bien.`;
  }
  if (dias === 1) return `Para cumplir: ${tomates(porDia)} hoy, que es el último día de la semana.`;
  return `Para cumplir: ${tomates(porDia)} al día en los ${dias} días que quedan (sábado y domingo incluidos).`;
}
