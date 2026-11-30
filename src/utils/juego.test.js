import { describe, expect, it } from 'vitest';
import { diasRacha, nivel, rachaActiva, textoPuntos, veredictoHoy } from './juego.js';

const MIN = 60_000;
const foco = (dia, minutos, hora = 18) => {
  const inicio = +new Date(2026, 10, dia, hora);
  return { completo: minutos >= 25, fin: inicio + minutos * MIN, tramos: [{ modo: 'codigo', inicio, fin: inicio + minutos * MIN }] };
};

describe('juego de la semana', () => {
  it('cada día de la semana tiene fuego, cara triste, hoy o futuro', () => {
    const lunes = new Date(2026, 10, 23);
    const estados = diasRacha([foco(23, 30), foco(25, 2)], lunes, +new Date(2026, 10, 26, 12)).map((d) => d.estado);
    expect(estados).toEqual(['fuego', 'triste', 'triste', 'hoy', 'futuro', 'futuro', 'futuro']);
  });

  it('la racha cuenta días seguidos con 5 minutos o más, aunque el tomate quede a medias', () => {
    const tomates = [foco(27, 6), foco(28, 40), foco(29, 10)];
    expect(rachaActiva(tomates, +new Date(2026, 10, 29, 22))).toBe(3);
    expect(rachaActiva(tomates, +new Date(2026, 10, 30, 9))).toBe(3);
    expect(rachaActiva([foco(27, 6), foco(29, 10)], +new Date(2026, 10, 29, 22))).toBe(1);
  });

  it('puntos y niveles', () => {
    expect(textoPuntos(1)).toBe('+1 punto');
    expect(textoPuntos(5)).toBe('+5 puntos');
    expect(nivel(0).nombre).toBe('Aprendiz');
    expect(nivel(103)).toMatchObject({ nombre: 'Constante', numero: 2, faltan: 47 });
    expect(nivel(1000).nombre).toBe('Maestro');
    expect(nivel(5000).progreso).toBe(1);
  });

  it('el veredicto del día', () => {
    expect(veredictoHoy(0, 140)).toBe('vacio');
    expect(veredictoHoy(60, 140)).toBe('camino');
    expect(veredictoHoy(150, 140)).toBe('ganado');
  });
});
