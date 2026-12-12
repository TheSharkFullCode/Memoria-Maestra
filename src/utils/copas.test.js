import { describe, expect, it } from 'vitest';
import { contarCopas, copaMasCerca, copasAcumuladas, copasDeModo, copasEntre } from './copas.js';

const MIN = 60_000;
const tomate = (dia, minutos, modo) => {
  const inicio = +new Date(2026, 11, dia, 18);
  return { id: `${dia}-${modo}`, inicio, fin: inicio + minutos * MIN, completo: minutos >= 25, tramos: [{ modo, inicio, fin: inicio + minutos * MIN }] };
};
const MODOS = [{ id: 'codigo' }, { id: 'ingles' }];

describe('copas acumuladas', () => {
  it('no vuelven a 0: suman todos los tomates, también los de semanas distintas y a medias', () => {
    const copas = copasAcumuladas(MODOS, [tomate(1, 100, 'codigo'), tomate(9, 30, 'codigo'), tomate(10, 10, 'codigo')]);
    expect(copas[0].tomates).toBeCloseTo(5.6);
    expect(copas[0].actual.id).toBe('bronce');
    expect(copas[0].siguiente.id).toBe('plata');
    expect(copas[0].falta).toBeCloseTo(9.4);
    expect(contarCopas(copas)).toBe(1);
  });

  it('el porcentaje es el camino entre la copa que tienes y la siguiente', () => {
    expect(copasDeModo(10).porcentaje).toBe(50);
    expect(copasDeModo(2).porcentaje).toBe(40);
    expect(copasDeModo(150)).toMatchObject({ siguiente: null, porcentaje: 100, falta: 0 });
  });

  it('dice la copa más cerca y las ganadas en un tramo', () => {
    const tomates = [tomate(1, 130, 'codigo'), tomate(8, 110, 'ingles')];
    expect(copaMasCerca(copasAcumuladas(MODOS, tomates)).modo.id).toBe('ingles');
    expect(copasEntre(MODOS, tomates, +new Date(2026, 11, 2), +new Date(2026, 11, 20))).toBe(0);
    expect(copasEntre(MODOS, tomates, 0, +new Date(2026, 11, 2))).toBe(1);
  });
});
