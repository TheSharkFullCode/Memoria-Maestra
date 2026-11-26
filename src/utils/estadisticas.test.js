import { describe, expect, it } from 'vitest';
import { contarCompletos, minutosConexion, minutosPorDia, minutosPorModo } from './estadisticas.js';
import { modoPrincipal } from './tramos.js';

const h = (hora, min = 0) => +new Date(2026, 10, 26, hora, min);
const tomate = {
  id: 'a',
  completo: true,
  fin: h(10, 25),
  tramos: [
    { modo: 'codigo', inicio: h(10), fin: h(10, 15) },
    { modo: 'estudiar', inicio: h(10, 15), fin: h(10, 25) },
  ],
};

describe('estadísticas', () => {
  it('reparte los minutos de un tomate entre sus modos', () => {
    expect(minutosPorModo([tomate], h(0), h(23))).toEqual({ codigo: 15, estudiar: 10 });
    expect(modoPrincipal(tomate)).toBe('codigo');
  });

  it('solo cuenta lo que cae dentro del rango', () => {
    expect(minutosPorModo([tomate], h(10, 20), h(23))).toEqual({ estudiar: 5 });
  });

  it('agrupa por días y cuenta tomates completos', () => {
    const [dia] = minutosPorDia([tomate], [new Date(2026, 10, 26)]);
    expect(dia.total).toBe(25);
    expect(contarCompletos([tomate], h(0), h(23))).toBe(1);
  });

  it('la conexión abierta cuenta hasta ahora', () => {
    expect(minutosConexion([{ inicio: h(9), fin: null }], h(0), h(23), h(10))).toBe(60);
  });
});
