/* Historial resumido: los minutos por modo en orden de importancia (el orden de data/modos.js). Funciones puras. */
import { claveDia, inicioDia } from './fechas.js';
import { aMinutos } from './tiempo.js';
import { duracionTomate } from './tramos.js';

/** Minutos por modo, en orden de importancia (Memorizar primero) y sin los de menos de 1 minuto */
export function reparto(tomates, modos) {
  const minutos = {};
  for (const tramo of tomates.flatMap((t) => t.tramos)) {
    if (tramo.fin != null) minutos[tramo.modo] = (minutos[tramo.modo] ?? 0) + aMinutos(tramo.fin - tramo.inicio);
  }
  return modos.filter((m) => (minutos[m.id] ?? 0) >= 1).map((m) => ({ modo: m, minutos: minutos[m.id] }));
}

/** Resumen de un día: total, tomates completos y parados, reparto y lo que recordaste */
export function resumenDia(tomates, modos) {
  return {
    minutos: tomates.reduce((suma, t) => suma + aMinutos(duracionTomate(t)), 0),
    completos: tomates.filter((t) => t.completo).length,
    parados: tomates.filter((t) => !t.completo).length,
    reparto: reparto(tomates, modos),
    notas: tomates.filter((t) => t.nota).map((t) => ({ id: t.id, texto: t.nota })),
  };
}

/** Separa hoy de los días anteriores (del más reciente al más antiguo): { hoy, anteriores } */
export function agruparPorDia(tomates, ahora) {
  const grupos = new Map();
  for (const tomate of [...tomates].sort((a, b) => b.inicio - a.inicio)) {
    const clave = claveDia(tomate.inicio);
    if (!grupos.has(clave)) grupos.set(clave, { clave, dia: inicioDia(tomate.inicio), tomates: [] });
    grupos.get(clave).tomates.push(tomate);
  }
  const hoy = grupos.get(claveDia(ahora)) ?? { clave: claveDia(ahora), dia: inicioDia(ahora), tomates: [] };
  return { hoy, anteriores: [...grupos.values()].filter((g) => g.clave !== hoy.clave) };
}
