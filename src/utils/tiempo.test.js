import { describe, expect, it } from 'vitest';
import { formatearDecimal, formatearMinutos, formatearReloj } from './tiempo.js';

describe('tiempo', () => {
  it('formatea el reloj del tomate', () => {
    expect(formatearReloj(25 * 60_000)).toBe('25:00');
    expect(formatearReloj(61_000)).toBe('01:01');
    expect(formatearReloj(3_900_000)).toBe('1:05:00');
    expect(formatearReloj(-5)).toBe('00:00');
  });

  it('formatea minutos como horas legibles', () => {
    expect(formatearMinutos(0)).toBe('0 min');
    expect(formatearMinutos(40)).toBe('40 min');
    expect(formatearMinutos(120)).toBe('2 h');
    expect(formatearMinutos(135.4)).toBe('2 h 15 min');
  });

  it('usa coma decimal', () => {
    expect(formatearDecimal(2.46)).toBe('2,5');
  });
});
