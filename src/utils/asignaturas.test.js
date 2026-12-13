import { describe, expect, it } from 'vitest';
import { minutosDeHora, planDelDia } from './asignaturas.js';

const MIN = 60_000;
const DIA = [
  { inicio: '18:00', fin: '18:25', tipo: 'tomate', asignatura: 'a' },
  { inicio: '18:30', fin: '21:00', tipo: 'clase', texto: 'Zoom' },
  { inicio: '21:30', fin: '21:55', tipo: 'tomate', asignatura: 'a' },
  { inicio: '22:00', fin: '22:25', tipo: 'tomate', asignatura: 'b' },
];
const HORARIO = [DIA, DIA, DIA, DIA, DIA, [], []];
const tomate = (hora, minutos, asignatura) => {
  const inicio = +new Date(2026, 11, 7, hora);
  return { id: `${hora}${asignatura}`, inicio, fin: inicio + minutos * MIN, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin: inicio + minutos * MIN }] };
};

describe('el horario de hoy', () => {
  it('pasa horas a minutos', () => {
    expect(minutosDeHora('18:30')).toBe(1110);
  });

  it('solo tiene tomates: cada tomate completo llena el siguiente bloque de su asignatura, con sus minutos', () => {
    const plan = planDelDia(HORARIO, [tomate(18, 25, 'a')], new Date(2026, 11, 7, 18, 40));
    expect(plan.map((b) => [b.asignatura, b.hecho, b.minutos])).toEqual([['a', true, 25], ['a', false, 0], ['b', false, 0]]);
  });

  it('los minutos de un tomate a medias se apuntan en el primer bloque pendiente de su asignatura', () => {
    const plan = planDelDia(HORARIO, [tomate(18, 25, 'a'), tomate(19, 12, 'a')], new Date(2026, 11, 7, 21, 40));
    expect(plan[1]).toMatchObject({ hecho: false, minutos: 12, ahora: true });
  });
});
