import { describe, expect, it } from 'vitest';
import { diasMes, diasSemana, indiceDia, inicioSemana } from './fechas.js';

describe('fechas', () => {
  it('la semana empieza en lunes', () => {
    const jueves = new Date(2026, 10, 26, 18, 30);
    const lunes = inicioSemana(jueves);
    expect(lunes.getDate()).toBe(23);
    expect(lunes.getHours()).toBe(0);
  });

  it('el domingo pertenece a la semana que empezó el lunes anterior', () => {
    const domingo = new Date(2026, 10, 29, 10);
    expect(inicioSemana(domingo).getDate()).toBe(23);
    expect(indiceDia(domingo)).toBe(6);
  });

  it('una semana tiene 7 días y noviembre 30', () => {
    expect(diasSemana(new Date(2026, 10, 23))).toHaveLength(7);
    expect(diasMes(new Date(2026, 10, 5))).toHaveLength(30);
  });
});
