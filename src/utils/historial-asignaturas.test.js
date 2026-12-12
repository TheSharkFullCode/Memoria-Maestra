import { describe, expect, it } from 'vitest';
import { diaPorAsignaturas } from './historial-asignaturas.js';

const MIN = 60_000;
const DIA = new Date(2026, 11, 7);
const HORARIO = Array(7).fill([{ tipo: 'tomate', asignatura: 'a' }, { tipo: 'tomate', asignatura: 'b' }]);
const tomate = (asignatura, minutos, extra = {}) => {
  const inicio = +new Date(2026, 11, 7, 18);
  return { id: `${asignatura}${minutos}`, inicio, fin: inicio + minutos * MIN, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin: inicio + minutos * MIN }], ...extra };
};

describe('historial por asignaturas', () => {
  it('cuenta plan, hechos, minutos, apuntes y lo que no tiene asignatura', () => {
    const r = diaPorAsignaturas([tomate('a', 25, { nota: 'arrays' }), tomate('', 10)], [{ id: 'a' }, { id: 'b' }, { id: 'c' }], HORARIO, DIA);
    expect(r.filas.map((f) => f.asignatura.id)).toEqual(['a', 'b']);
    expect(r.filas[0]).toMatchObject({ plan: 1, hechos: 1, minutos: 25 });
    expect(r.filas[0].apuntes[0].nota).toBe('arrays');
    expect(r.otros).toMatchObject({ cuantos: 1, minutos: 10 });
    expect(r.horario).toEqual({ hechos: 1, total: 2 });
  });
});
