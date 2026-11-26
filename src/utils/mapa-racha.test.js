import { describe, expect, it } from 'vitest';
import { mapaHoras } from './mapa-horas.js';
import { racha } from './racha.js';

const d = (dia, hora, min = 0) => +new Date(2026, 10, dia, hora, min);

describe('mapa de horas', () => {
  it('reparte un tramo que cruza la hora en punto', () => {
    const t = { tramos: [{ modo: 'codigo', inicio: d(26, 9, 50), fin: d(26, 10, 15) }] };
    const mapa = mapaHoras([t], d(23, 0), d(30, 0));
    expect(mapa[3][9]).toBe(10);
    expect(mapa[3][10]).toBe(15);
  });
});

describe('racha', () => {
  const completo = (dia) => ({ completo: true, fin: d(dia, 12) });

  it('cuenta los días seguidos con tomate', () => {
    expect(racha([completo(24), completo(25), completo(26)], new Date(2026, 10, 26, 20))).toBe(3);
  });

  it('si hoy aún no hay tomate, la racha de ayer sigue viva', () => {
    expect(racha([completo(24), completo(25)], new Date(2026, 10, 26, 8))).toBe(2);
  });

  it('un hueco corta la racha', () => {
    expect(racha([completo(23), completo(25)], new Date(2026, 10, 25, 20))).toBe(1);
  });
});
