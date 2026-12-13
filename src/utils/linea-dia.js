/* La línea del día: cada tomate colocado en su hora, de las 6:00 a las 24:00. Función pura. */
import { aMinutos } from './tiempo.js';

/** Horas que abarca la línea del día */
export const LINEA = { desde: 6, hasta: 24 };

const minutosLinea = (LINEA.hasta - LINEA.desde) * 60;

/** [{ id, asignatura, desde, ancho }] en % de la línea (lo que cae fuera de 6:00-24:00 se recorta) */
export function lineaDia(tomates, dia) {
  const origen = new Date(dia).setHours(LINEA.desde, 0, 0, 0);
  return tomates
    .map((t) => {
      const inicio = Math.max(0, aMinutos(t.inicio - origen));
      const fin = Math.min(minutosLinea, aMinutos(t.fin - origen));
      return { id: t.id, asignatura: t.asignatura, desde: (inicio / minutosLinea) * 100, ancho: (Math.max(0, fin - inicio) / minutosLinea) * 100 };
    })
    .filter((s) => s.ancho > 0);
}
