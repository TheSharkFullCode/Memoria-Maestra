/* Un tramo es un trozo de un tomate dedicado a un modo: { modo, inicio, fin }. */

/** Milisegundos del tramo que caen dentro de [desde, hasta) */
export function solape(tramo, desde, hasta) {
  if (tramo.fin == null) return 0;
  return Math.max(0, Math.min(tramo.fin, hasta) - Math.max(tramo.inicio, desde));
}

/** Todos los tramos de una lista de tomates */
export const todosLosTramos = (tomates) => tomates.flatMap((t) => t.tramos);

/** Duración total de un tomate (suma de sus tramos cerrados) */
export const duracionTomate = (tomate) =>
  tomate.tramos.reduce((suma, t) => suma + solape(t, -Infinity, Infinity), 0);

/** Cierra el último tramo abierto en el instante indicado */
export function cerrarTramo(tramos, ahora) {
  return tramos.map((t) => (t.fin == null ? { ...t, fin: Math.max(ahora, t.inicio) } : t));
}

/** Cierra el tramo abierto y abre otro nuevo para el modo indicado */
export const abrirTramo = (tramos, modo, ahora) => [
  ...cerrarTramo(tramos, ahora),
  { modo, inicio: ahora, fin: null },
];

/** El modo con más minutos en un tomate (para pintarlo con su color) */
export function modoPrincipal(tomate) {
  const porModo = {};
  for (const t of tomate.tramos) porModo[t.modo] = (porModo[t.modo] ?? 0) + solape(t, -Infinity, Infinity);
  return Object.entries(porModo).sort((a, b) => b[1] - a[1])[0]?.[0];
}
