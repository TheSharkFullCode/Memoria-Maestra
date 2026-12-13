/* La línea del día: cada tomate colocado en su hora, de las 6:00 a las 24:00. Función pura. */
import { aMinutos } from './tiempo.js';

/** Horas que abarca la línea del día */
export const LINEA = { desde: 6, hasta: 24 };

const minutosLinea = (LINEA.hasta - LINEA.desde) * 60;

/** Un trozo por cada tramo cerrado de cada tomate (las pausas quedan en blanco): [{ id, asignatura, desde, ancho }] en % */
export function lineaDia(tomates, dia) {
  const origen = new Date(dia).setHours(LINEA.desde, 0, 0, 0);
  return tomates
    .flatMap((t) => t.tramos.filter((tr) => tr.fin != null).map((tr, i) => ({ id: `${t.id}-${i}`, asignatura: t.asignatura, tr })))
    .map(({ id, asignatura, tr }) => {
      const inicio = Math.max(0, aMinutos(tr.inicio - origen));
      const fin = Math.min(minutosLinea, aMinutos(tr.fin - origen));
      return { id, asignatura, desde: (inicio / minutosLinea) * 100, ancho: (Math.max(0, fin - inicio) / minutosLinea) * 100 };
    })
    .filter((s) => s.ancho > 0);
}
