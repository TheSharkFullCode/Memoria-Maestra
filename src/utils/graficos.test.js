import { describe, expect, it } from 'vitest';
import { segmentosBarra, trozosDonut } from './graficos.js';

const modos = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

describe('gráficos', () => {
  it('el donut reparte el círculo y se salta los modos vacíos', () => {
    const trozos = trozosDonut(modos, { a: 30, c: 10 }, 40);
    expect(trozos.map((t) => [t.modo.id, t.parte, t.inicio])).toEqual([['a', 0.75, 0], ['c', 0.25, 0.75]]);
  });

  it('las barras se apilan de abajo arriba', () => {
    const { segmentos, cima } = segmentosBarra(modos, { a: 50, b: 50 }, 100, 100, 200);
    expect(segmentos.map((s) => s.y)).toEqual([150, 100]);
    expect(cima).toBe(100);
  });
});
