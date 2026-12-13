/* Tu diario: los días con estudio, los huecos sin foco entre ellos y a qué asignatura fue cada minuto. Funciones puras. */
import { DIA_MS, inicioDia } from './fechas.js';
import { aMinutos } from './tiempo.js';
import { cerrarTramo, duracionTomate } from './tramos.js';

const diasEntre = (a, b) => Math.round((+inicioDia(a) - +inicioDia(b)) / DIA_MS);

/** Los días (del más reciente al más antiguo) con un { tipo: 'hueco', dias } donde hubo días sin foco, empezando desde hoy */
export function entradasDiario(dias, ahora) {
  const entradas = [];
  let anterior = ahora;
  for (const d of dias) {
    const hueco = diasEntre(anterior, d.dia) - 1;
    if (hueco > 0) entradas.push({ tipo: 'hueco', clave: `hueco-${d.clave}`, dias: hueco });
    entradas.push({ tipo: 'dia', ...d });
    anterior = d.dia;
  }
  return entradas;
}

/** Minutos de cada asignatura en unos tomates, de más a menos: [{ asignatura (null = otras cosas), minutos }] */
export function asignaturasDelDia(tomates, asignaturas) {
  const porId = new Map();
  for (const t of tomates) {
    const asignatura = asignaturas.find((a) => a.id === t.asignatura) ?? null;
    const clave = asignatura?.id ?? '';
    const previo = porId.get(clave) ?? { asignatura, minutos: 0 };
    porId.set(clave, { ...previo, minutos: previo.minutos + aMinutos(duracionTomate(t)) });
  }
  return [...porId.values()].filter((f) => f.minutos >= 1).sort((a, b) => b.minutos - a.minutos);
}

/** El tomate que está en marcha, cerrado en «ahora» para poder medirlo y pintarlo (no se guarda) */
export const tomateEnCurso = (tomate, ahora) => ({ ...tomate, fin: ahora, tramos: cerrarTramo(tomate.tramos, ahora) });
