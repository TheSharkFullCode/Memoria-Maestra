import { describe, expect, it } from 'vitest';
import { desglosePuntos, diamantes, fuegoDeRacha, mejorRacha } from './tesoros.js';

const MIN = 60_000;
const tomate = (dia, minutos) => {
  const inicio = +new Date(2026, 11, dia, 18);
  return { id: `${dia}`, inicio, fin: inicio + minutos * MIN, completo: minutos >= 25, tramos: [{ modo: 'codigo', inicio, fin: inicio + minutos * MIN }] };
};

describe('tesoros de la carrera', () => {
  it('1 diamante cada 10 h de foco, con lo que falta para el siguiente', () => {
    expect(diamantes(0)).toMatchObject({ ganados: 0, falta: 10, porcentaje: 0 });
    expect(diamantes(15.1 * 60)).toMatchObject({ ganados: 1 });
    expect(diamantes(15.1 * 60).falta).toBeCloseTo(4.9);
    expect(diamantes(15 * 60).porcentaje).toBeCloseTo(50);
  });

  it('el fuego crece con la racha: sin fuego, chispa a los 3 días, hoguera a los 7…', () => {
    expect(fuegoDeRacha(2)).toMatchObject({ actual: null, siguiente: { nombre: 'Chispa' }, faltan: 1 });
    expect(fuegoDeRacha(8)).toMatchObject({ actual: { nombre: 'Hoguera', llamas: 2 }, siguiente: { nombre: 'Incendio' }, faltan: 6 });
    expect(fuegoDeRacha(90)).toMatchObject({ actual: { nombre: 'Volcán' }, siguiente: null, faltan: 0 });
  });

  it('la mejor racha de tu historia: días seguidos con al menos 5 min de foco', () => {
    expect(mejorRacha([tomate(1, 25), tomate(2, 10), tomate(3, 3), tomate(4, 25), tomate(5, 25), tomate(6, 25)])).toBe(3);
    expect(mejorRacha([])).toBe(0);
  });

  it('de dónde salen los puntos: foco, días con fuego, rituales y copas', () => {
    expect(desglosePuntos({ minutos: 860, dias: 6, rituales: 0, objetivos: 2 })).toEqual({ foco: 34, dias: 6, rituales: 0, copas: 10 });
  });
});
