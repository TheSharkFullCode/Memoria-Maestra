import { describe, expect, it } from 'vitest';
import { alternarPaso, autoDelDia, cambiarPorque, estadoRitual, recortar, semanaRitual } from './ritual.js';

const PASOS = [{ id: 'calienta' }, { id: 'porque', auto: 'porque' }, { id: 'tomate', auto: 'tomate' }];
const HOY = new Date(2026, 10, 30, 20);
const tomate = (dia) => ({ completo: true, fin: +new Date(2026, 10, dia, 18) });

describe('ritual diario', () => {
  it('marca y desmarca pasos del día', () => {
    const r = alternarPaso({}, HOY, 'calienta');
    expect(r['2026-11-30'].hechos).toEqual(['calienta']);
    expect(alternarPaso(r, HOY, 'calienta')['2026-11-30'].hechos).toEqual([]);
  });

  it('el tomate y el porqué se marcan solos con datos reales', () => {
    const delDia = { hechos: ['calienta'], porque: 'Ser programador' };
    const estado = estadoRitual(PASOS, delDia, autoDelDia([tomate(30)], HOY, delDia));
    expect(estado).toMatchObject({ cuantos: 3, completo: true, siguiente: null });
    const vacio = estadoRitual(PASOS, {}, autoDelDia([tomate(29)], HOY));
    expect(vacio).toMatchObject({ cuantos: 0, completo: false });
    expect(vacio.siguiente.id).toBe('calienta');
  });

  it('cuenta qué días de la semana completaste el ritual', () => {
    const registro = { '2026-11-23': { hechos: ['calienta'], porque: 'DAW' }, '2026-11-30': { hechos: ['calienta'] } };
    const semana = semanaRitual(PASOS, registro, [tomate(23), tomate(30)], new Date(2026, 10, 23));
    expect(semana).toEqual([true, false, false, false, false, false, false]);
  });

  it('guarda el porqué y olvida lo de hace más de 2 semanas', () => {
    const r = cambiarPorque({ '2026-11-1': { hechos: ['calienta'] } }, HOY, 'Aprobar DAW');
    expect(r).toEqual({ '2026-11-30': { porque: 'Aprobar DAW' } });
    expect(Object.keys(recortar({ '2026-11-16': {}, '2026-11-15': {} }, HOY))).toEqual(['2026-11-16']);
  });
});
