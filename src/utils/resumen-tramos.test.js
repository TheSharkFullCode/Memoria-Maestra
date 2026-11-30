import { describe, expect, it } from 'vitest';
import { nombreCorto, resumirTramos } from './resumen-tramos.js';

describe('resumen del tomate en curso', () => {
  it('suma por modo y el tramo abierto cuenta hasta ahora', () => {
    const tramos = [
      { modo: 'codigo', inicio: 0, fin: 600 },
      { modo: 'repasar', inicio: 600, fin: 900 },
      { modo: 'codigo', inicio: 900, fin: null },
    ];
    expect(resumirTramos(tramos, 1000)).toEqual([
      { modo: 'codigo', ms: 700 },
      { modo: 'repasar', ms: 300 },
    ]);
  });

  it('acorta los nombres con barra', () => {
    expect(nombreCorto('Código / trabajo')).toBe('Código');
    expect(nombreCorto('Repasar')).toBe('Repasar');
  });
});
