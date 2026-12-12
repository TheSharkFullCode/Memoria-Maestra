/* El historial por asignaturas: qué pedía el horario ese día, qué hiciste y lo que apuntaste. Funciones puras. */
import { indiceDia } from './fechas.js';
import { aMinutos } from './tiempo.js';
import { duracionTomate } from './tramos.js';

const minutos = (tomates) => tomates.reduce((s, t) => s + aMinutos(duracionTomate(t)), 0);
const apuntes = (tomates) =>
  tomates.filter((t) => t.materia || t.nota).map((t) => ({ id: t.id, materia: t.materia, nota: t.nota }));

/**
 * Un día por asignaturas: [{ asignatura, plan, hechos, minutos, apuntes }] (solo las que tocaban o tuvieron tomates)
 * y los tomates sin asignatura en «otros».
 */
export function diaPorAsignaturas(tomates, asignaturas, horario, dia) {
  const bloques = horario[indiceDia(dia)].filter((b) => b.tipo === 'tomate');
  const filas = asignaturas.map((asignatura) => {
    const suyos = tomates.filter((t) => t.asignatura === asignatura.id);
    return {
      asignatura,
      plan: bloques.filter((b) => b.asignatura === asignatura.id).length,
      hechos: suyos.filter((t) => t.completo).length,
      minutos: minutos(suyos),
      apuntes: apuntes(suyos),
    };
  });
  const otros = tomates.filter((t) => !asignaturas.some((a) => a.id === t.asignatura));
  return {
    filas: filas.filter((f) => f.plan > 0 || f.minutos > 0),
    otros: { cuantos: otros.length, minutos: minutos(otros), apuntes: apuntes(otros) },
    horario: { hechos: filas.reduce((s, f) => s + Math.min(f.hechos, f.plan), 0), total: bloques.length },
  };
}
