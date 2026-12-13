import { describe, expect, it } from 'vitest';
import { contarEn } from './pomodoro-asignar.js';

describe('apuntar el tomate en marcha a una asignatura', () => {
  it('cambia la asignatura del tomate en marcha y la del estado', () => {
    const e = contarEn({ fase: 'foco', asignatura: '', tomate: { id: 'x', asignatura: '' } }, 'cascada');
    expect(e.asignatura).toBe('cascada');
    expect(e.tomate.asignatura).toBe('cascada');
  });

  it('sin tomate en marcha no cambia nada', () => {
    const e = { fase: 'parado', asignatura: '', tomate: null };
    expect(contarEn(e, 'cascada')).toBe(e);
  });
});
