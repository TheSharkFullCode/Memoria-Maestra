/* Resumen del tomate en curso: cuánto tiempo lleva apuntado cada modo. */

/** [{ modo, ms }] en el orden en que apareció cada modo; el tramo abierto cuenta hasta «ahora» */
export function resumirTramos(tramos, ahora) {
  const porModo = new Map();
  for (const t of tramos) {
    const ms = Math.max(0, (t.fin ?? ahora) - t.inicio);
    porModo.set(t.modo, (porModo.get(t.modo) ?? 0) + ms);
  }
  return [...porModo].map(([modo, ms]) => ({ modo, ms }));
}

/** "Código / trabajo" → "Código" (para el rótulo del tomate) */
export const nombreCorto = (nombre) => nombre.split('/')[0].trim();
