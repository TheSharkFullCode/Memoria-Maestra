import { describe, expect, it } from 'vitest';
import { asignaturasSemana } from './asignaturas-semana.js';

const MIN = 60_000;
const LUNES = new Date(2026, 11, 7);
const tomate = (dia, minutos, asignatura = 'a', hora = 18) => {
  const inicio = +new Date(2026, 11, dia, hora);
  const fin = inicio + minutos * MIN;
  return { id: `${dia}-${hora}-${asignatura}`, inicio, fin, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin }] };
};

describe('asignaturas de la semana', () => {
  const lista = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const ahora = +new Date(2026, 11, 10, 12);
  const r = asignaturasSemana([tomate(7, 50, 'a'), tomate(9, 25, 'a'), tomate(3, 25, 'b'), tomate(8, 10, '')], lista, LUNES, ahora);

  it('minutos de la semana, porcentaje frente a la que más y días desde la última vez', () => {
    expect(r.filas.map((f) => [f.asignatura.id, f.minutos, f.porcentaje, f.diasDesde])).toEqual([
      ['a', 75, 100, 1],
      ['b', 0, 0, 7],
      ['c', 0, 0, null],
    ]);
    expect(r.otras).toBe(10);
  });

  it('la más olvidada es la que nunca tocaste o la que lleva más días sin tocar', () => {
    expect(r.olvidada.asignatura.id).toBe('c');
  });
});
