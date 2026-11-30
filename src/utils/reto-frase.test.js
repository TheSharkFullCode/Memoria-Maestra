import { describe, expect, it } from 'vitest';
import { apuntar, bloqueFrase, contarRetos, faltaParaCambio, fraseQueToca, parecido, retoSuperado, yaMemorizada } from './reto-frase.js';

const FRASES = ['a', 'b', 'c'];
const H = 3_600_000;

describe('reto de la frase', () => {
  it('cambia cada 3 horas y «Otra frase» solo vale dentro del mismo bloque', () => {
    const ahora = 10 * 3 * H + H;
    expect(fraseQueToca(FRASES, ahora)).toBe('b');
    expect(fraseQueToca(FRASES, ahora, { bloque: bloqueFrase(ahora), extra: 1 })).toBe('c');
    expect(fraseQueToca(FRASES, ahora + 2 * H, { bloque: bloqueFrase(ahora), extra: 1 })).toBe('c');
    expect(fraseQueToca(FRASES, ahora + 3 * H, { bloque: bloqueFrase(ahora), extra: 1 })).toBe('c');
    expect(faltaParaCambio(ahora)).toBe(2 * H);
  });

  it('compara sin tildes, mayúsculas ni signos y dice qué palabras faltaron', () => {
    const original = 'Piensa en lo que quieres conseguir, no en lo que temes.';
    expect(parecido(original, 'piensa en lo que quieres conseguir no en lo que temes')).toEqual({ porcentaje: 100, faltan: [] });
    const casi = parecido(original, 'piensa en lo que quieres, no en lo que temes');
    expect(casi.faltan).toEqual(['conseguir']);
    expect(retoSuperado(casi)).toBe(true);
    expect(retoSuperado(parecido(original, 'piensa en lo que quieres'))).toBe(false);
    expect(parecido('Hará más por tu éxito', 'hara por tu').faltan).toEqual(['más', 'éxito']);
  });

  it('cuenta las frases memorizadas, distintas y de hoy', () => {
    const hoy = +new Date(2026, 10, 30, 21);
    let retos = apuntar({}, 'Haz lo que sea, pero empieza.', hoy - 30 * H);
    retos = apuntar(retos, 'haz lo que sea pero empieza', hoy);
    retos = apuntar(retos, 'Otra frase', hoy);
    expect(contarRetos(retos, hoy)).toEqual({ total: 2, hoy: 2 });
    expect(yaMemorizada(retos, 'HAZ lo que sea, pero empieza')).toBe(true);
  });
});
