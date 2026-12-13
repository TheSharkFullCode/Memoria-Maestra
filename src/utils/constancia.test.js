import { describe, expect, it } from 'vitest';
import { constancia } from './constancia.js';

const MIN = 60_000;
const tomate = (dia, minutos, asignatura = 'a', hora = 18, extra = {}) => {
  const inicio = +new Date(2026, 11, dia, hora);
  const fin = inicio + minutos * MIN;
  return { id: `${dia}-${hora}-${asignatura}`, inicio, fin, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin }], ...extra };
};
const AHORA = +new Date(2026, 11, 13, 12); // domingo

describe('constancia de las últimas 4 semanas', () => {
  const c = constancia([tomate(7, 50), tomate(8, 25), tomate(9, 25), tomate(11, 10), tomate(1, 30)], AHORA);

  it('4 filas de lunes a domingo que terminan esta semana', () => {
    expect(c.filas).toHaveLength(4);
    expect(c.filas.every((f) => f.length === 7)).toBe(true);
    expect(c.filas[0][0].dia).toEqual(new Date(2026, 10, 16));
    expect(c.filas[3][6].estado).toBe('hoy');
  });

  it('días con foco, mejor racha y media de foco por día con foco', () => {
    expect(c.diasConFoco).toBe(5);
    expect(c.diasPasados).toBe(28);
    expect(c.mejorRacha).toBe(3);
    expect(c.media).toBe(28);
  });
});
