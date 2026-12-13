import { describe, expect, it } from 'vitest';
import { veredictoDia, VEREDICTOS } from './veredicto-dia.js';

describe('nota del día', () => {
  it('pone la nota del día según el horario y el foco', () => {
    expect(veredictoDia({ minutos: 30, hechos: 4, total: 4 })).toBe(VEREDICTOS.redondo);
    expect(veredictoDia({ minutos: 60, hechos: 1, total: 4 })).toBe(VEREDICTOS.bueno);
    expect(veredictoDia({ minutos: 5, hechos: 0, total: 4 })).toBe(VEREDICTOS.algo);
    expect(veredictoDia({ minutos: 0, hechos: 0, total: 0 })).toBe(VEREDICTOS.descanso);
  });
});
