import { describe, expect, it } from 'vitest';
import { textoRitmo } from './ritmo-texto.js';

const progreso = (hechos, objetivo) => ({ hechos, objetivo });

describe('texto del ritmo para cumplir un objetivo', () => {
  it('reparte lo que falta entre los días que quedan (en plural)', () => {
    expect(textoRitmo(progreso(1, 5), 4)).toBe('Para cumplir: 1 tomate al día en los 4 días que quedan (sábado y domingo incluidos).');
  });

  it('el último día habla de hoy, sin «los 1 días»', () => {
    expect(textoRitmo(progreso(4, 5), 1)).toBe('Para cumplir: 1 tomate hoy, que es el último día de la semana.');
  });

  it('nunca pide más de 2 al día: si no da, lo dice con calma', () => {
    expect(textoRitmo(progreso(0, 5), 1)).toBe('Esta semana ya no da para todo: con 1 o 2 tomates al día vas bien.');
  });
});
