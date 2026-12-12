import { describe, expect, it } from 'vitest';
import { minutosDeHora, objetivoSemanal, planDelDia, progresoAsignaturas } from './asignaturas.js';

const DIA = [
  { inicio: '18:00', fin: '18:25', tipo: 'tomate', asignatura: 'a' },
  { inicio: '18:30', fin: '21:00', tipo: 'clase', texto: 'Zoom' },
  { inicio: '21:30', fin: '21:55', tipo: 'tomate', asignatura: 'a' },
];
const HORARIO = [DIA, DIA, DIA, DIA, DIA, [], []];
const tomate = (fin, asignatura, completo = true) => ({ id: `${fin}`, fin: +fin, completo, asignatura });
const LUNES = new Date(2026, 11, 7);

describe('asignaturas y horario', () => {
  it('pasa horas a minutos', () => {
    expect(minutosDeHora('18:30')).toBe(1110);
  });

  it('marca hechos por orden y el bloque de ahora', () => {
    const ahora = new Date(2026, 11, 7, 19, 0);
    const plan = planDelDia(HORARIO, [tomate(new Date(2026, 11, 7, 18, 25), 'a')], ahora);
    expect(plan.map((b) => b.hecho)).toEqual([true, undefined, false]);
    expect(plan[1].ahora).toBe(true);
  });

  it('el objetivo semanal sale del horario y solo cuentan los completos', () => {
    expect(objetivoSemanal(HORARIO)).toEqual({ a: 10 });
    const tomates = [tomate(new Date(2026, 11, 8, 18), 'a'), tomate(new Date(2026, 11, 8, 19), 'a', false)];
    expect(progresoAsignaturas([{ id: 'a' }], HORARIO, tomates, LUNES)[0]).toMatchObject({ hechos: 1, objetivo: 10 });
  });
});
