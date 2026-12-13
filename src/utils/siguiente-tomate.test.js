import { describe, expect, it } from 'vitest';
import { siguienteTomate } from './siguiente-tomate.js';

const finde = [
  { inicio: '10:00', fin: '10:25', tipo: 'tomate', asignatura: 'cascada', hecho: false },
  { inicio: '10:30', fin: '10:55', tipo: 'tomate', asignatura: 'cascada', hecho: false },
  { inicio: '11:00', fin: '15:00', tipo: 'descanso' },
];
const minuto = (h, m) => h * 60 + m;

describe('siguiente tomate del horario', () => {
  it('antes de empezar el día propone el primero, a tiempo', () => {
    expect(siguienteTomate(finde, minuto(9, 0))).toMatchObject({ inicio: '10:00', atrasado: false });
  });

  it('si el primero ya pasó y el segundo sigue en hora, propone el segundo', () => {
    expect(siguienteTomate(finde, minuto(10, 40))).toMatchObject({ inicio: '10:30', atrasado: false });
  });

  it('si ya pasaron todos, propone el primero pendiente marcado como atrasado', () => {
    expect(siguienteTomate(finde, minuto(11, 47))).toMatchObject({ inicio: '10:00', atrasado: true });
  });

  it('si todo está hecho, no propone nada', () => {
    expect(siguienteTomate(finde.map((b) => ({ ...b, hecho: true })), minuto(12, 0))).toBeNull();
  });
});
