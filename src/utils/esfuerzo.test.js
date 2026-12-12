import { describe, expect, it } from 'vitest';
import { contarEsfuerzo, esfuerzoTotal, puntosDe, VACIO } from './esfuerzo.js';

const MIN = 60_000;
const foco = (dia, minutos, modo = 'codigo') => {
  const inicio = +new Date(2026, 10, dia, 18);
  const fin = inicio + minutos * MIN;
  return { id: `${dia}-${minutos}`, inicio, fin, completo: minutos >= 25, tramos: [{ modo, inicio, fin }] };
};
const PASOS = [{ id: 'a' }];
const MODOS = [{ id: 'codigo', objetivo: 2 }];
const datos = (tomates, ritual = {}) => ({ tomates, ritual, pasos: PASOS, modos: MODOS, objetivos: {} });

describe('esfuerzo y puntos', () => {
  it('cuenta minutos, días con fuego, rituales y copas acumuladas', () => {
    const e = contarEsfuerzo(datos([foco(23, 30), foco(24, 25), foco(25, 3)], { '2026-11-23': { hechos: ['a'] } }));
    expect(e).toEqual({ minutos: 58, completos: 2, dias: 2, rituales: 1, objetivos: 0 });
    expect(puntosDe(e)).toBe(2 + 2 + 1);
    const bronce = contarEsfuerzo(datos([foco(23, 75), foco(24, 50)]));
    expect(bronce.objetivos).toBe(1);
    expect(puntosDe(bronce)).toBe(5 + 2 + 5);
  });

  it('153 minutos en un día son 6 puntos + 1 por el día', () => {
    expect(puntosDe({ ...VACIO, minutos: 153, dias: 1 })).toBe(7);
  });

  it('el total suma el histórico y solo cuenta los tomates posteriores a «hasta»', () => {
    const limite = +new Date(2026, 10, 23);
    const historico = { ...VACIO, minutos: 50, dias: 1, hasta: limite };
    expect(esfuerzoTotal(historico, datos([foco(16, 50), foco(23, 25)])).minutos).toBe(75);
  });
});
