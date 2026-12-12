import { DIA_MS } from './fechas.js';

/*
 * Sistema Leitner: 5 cajas. Si aciertas, la ficha sube de caja y vuelve más tarde.
 * Si fallas, vuelve SIEMPRE a la caja 1. Al acertar en la caja 5, queda aprendida (caja 6).
 */
export const DIAS_CAJA = [0, 0, 1, 3, 7, 14];
export const APRENDIDA = 6;

export function crearFicha({ pregunta, respuesta, truco, tema = 'general' }, ahora, id) {
  const textos = { pregunta: pregunta.trim(), respuesta: respuesta.trim(), truco: truco.trim() };
  return { id, ...textos, tema: tema || 'general', caja: 1, proxima: ahora, creada: ahora };
}

export function responder(ficha, acierto, ahora) {
  if (!acierto) return { ...ficha, caja: 1, proxima: ahora };
  const caja = Math.min(APRENDIDA, ficha.caja + 1);
  const dias = DIAS_CAJA[caja] ?? 0;
  return { ...ficha, caja, proxima: ahora + dias * DIA_MS };
}

/** Fichas pendientes de repasar hasta el final de hoy */
export const fichasDeHoy = (fichas, finHoy) =>
  fichas.filter((f) => f.caja < APRENDIDA && f.proxima < +finHoy);

/** Cuántas fichas hay en cada caja: [caja1, caja2, … , aprendidas] */
export function contarPorCaja(fichas) {
  const cuentas = Array(APRENDIDA).fill(0);
  for (const f of fichas) cuentas[f.caja - 1] += 1;
  return cuentas;
}
