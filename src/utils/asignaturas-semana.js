/* A qué asignatura diste tu tiempo en una semana y cuál llevas más días sin tocar. Funciones puras. */
import { minutosPorModo, sumaMinutos } from './estadisticas.js';
import { DIA_MS, inicioDia, sumarDias } from './fechas.js';

const minutos = (tomates, desde, hasta) => sumaMinutos(minutosPorModo(tomates, desde, hasta));

/** Días enteros desde el último tomate de la lista (hasta «hasta»); null si nunca */
function diasDesde(suyos, hasta) {
  const ultimo = Math.max(...suyos.filter((t) => t.fin != null && t.fin < hasta).map((t) => t.fin));
  if (!Number.isFinite(ultimo)) return null;
  return Math.round((+inicioDia(hasta - 1) - +inicioDia(ultimo)) / DIA_MS);
}

/** [{ asignatura, minutos, porcentaje, diasDesde }], los minutos sin asignatura («otras») y la más olvidada */
export function asignaturasSemana(tomates, asignaturas, lunes, ahora) {
  const fin = sumarDias(lunes, 7);
  const hasta = Math.min(ahora, +fin);
  const crudas = asignaturas.map((asignatura) => {
    const suyos = tomates.filter((t) => t.asignatura === asignatura.id);
    return { asignatura, minutos: minutos(suyos, lunes, fin), diasDesde: diasDesde(suyos, hasta) };
  });
  const maximo = Math.max(0, ...crudas.map((f) => f.minutos));
  const filas = crudas.map((f) => ({ ...f, porcentaje: maximo > 0 ? Math.round((f.minutos / maximo) * 100) : 0 }));
  const ids = new Set(asignaturas.map((a) => a.id));
  const otras = minutos(tomates.filter((t) => !ids.has(t.asignatura)), lunes, fin);
  const peso = (f) => (f.diasDesde == null ? Infinity : f.diasDesde);
  const olvidada = filas.filter((f) => peso(f) >= 2).sort((a, b) => peso(b) - peso(a))[0] ?? null;
  return { filas, otras, olvidada };
}
