import { describe, expect, it } from 'vitest';
import { agruparPorDia, reparto, resumenDia } from './historial.js';

const MIN = 60_000;
const MODOS = [{ id: 'memorizar' }, { id: 'repasar' }, { id: 'codigo' }];
const tomate = (dia, hora, tramos, extra = {}) => {
  let inicio = +new Date(2026, 10, dia, hora);
  const lista = tramos.map(([modo, min]) => {
    const t = { modo, inicio, fin: inicio + min * MIN };
    inicio = t.fin;
    return t;
  });
  return { id: `${dia}-${hora}`, inicio: lista[0].inicio, fin: inicio, completo: true, nota: '', tramos: lista, ...extra };
};

describe('historial', () => {
  it('une los tramos del mismo modo, quita los de 0 min y pone Memorizar primero', () => {
    const t = tomate(30, 19, [['codigo', 5], ['memorizar', 11], ['repasar', 0.2], ['memorizar', 9]]);
    expect(reparto([t], MODOS).map((r) => [r.modo.id, r.minutos])).toEqual([['memorizar', 20], ['codigo', 5]]);
  });

  it('resume el día con lo que recordaste', () => {
    const r = resumenDia([tomate(29, 17, [['codigo', 25]], { nota: 'npm create vite' }), tomate(29, 18, [['codigo', 6]], { completo: false })], MODOS);
    expect(r).toMatchObject({ minutos: 31, completos: 1, parados: 1, notas: [{ texto: 'npm create vite' }] });
  });

  it('separa hoy de los días anteriores, del más reciente al más antiguo', () => {
    const { hoy, anteriores } = agruparPorDia([tomate(28, 9, [['codigo', 5]]), tomate(30, 9, [['codigo', 5]]), tomate(29, 9, [['codigo', 5]])], +new Date(2026, 10, 30, 21));
    expect(hoy.tomates).toHaveLength(1);
    expect(anteriores.map((a) => a.clave)).toEqual(['2026-11-29', '2026-11-28']);
    expect(agruparPorDia([], +new Date(2026, 11, 1)).hoy.tomates).toEqual([]);
  });
});
