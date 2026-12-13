import { describe, expect, it } from 'vitest';
import { ALCANCES, anadirBloque, aplicarA, cambiarBloque, quitarBloque } from './horario-editar.js';

const T = (inicio, fin, asignatura = 'a') => ({ inicio, fin, tipo: 'tomate', asignatura });
const D = (inicio, fin) => ({ inicio, fin, tipo: 'descanso', texto: 'Descanso' });

describe('editar el horario de un día', () => {
  it('al cambiar la hora de un bloque, el día se reordena por la hora de inicio', () => {
    const dia = cambiarBloque([T('10:00', '10:25'), T('11:00', '11:25')], 1, { inicio: '09:00', fin: '09:25' });
    expect(dia.map((b) => b.inicio)).toEqual(['09:00', '10:00']);
  });

  it('si el fin queda antes del inicio, el fin pasa a ser inicio + 25 min', () => {
    expect(cambiarBloque([T('10:00', '10:25')], 0, { inicio: '23:50' })[0].fin).toBe('23:59');
    expect(cambiarBloque([T('10:00', '10:25')], 0, { fin: '09:00' })[0].fin).toBe('10:25');
  });

  it('pasar un tomate a descanso le quita la asignatura y le pone texto (y al revés)', () => {
    const [d] = cambiarBloque([T('10:00', '10:25')], 0, { tipo: 'descanso' }, 'x');
    expect(d).toEqual({ inicio: '10:00', fin: '10:25', tipo: 'descanso', texto: 'Descanso' });
    const [t] = cambiarBloque([D('10:00', '10:05')], 0, { tipo: 'tomate' }, 'x');
    expect(t).toEqual({ inicio: '10:00', fin: '10:05', tipo: 'tomate', asignatura: 'x' });
  });

  it('añade un tomate de 25 min o un descanso de 5 justo después del último bloque, y quita bloques', () => {
    const dia = anadirBloque([T('10:00', '10:25')], 'tomate', 'b');
    expect(dia[1]).toEqual({ inicio: '10:30', fin: '10:55', tipo: 'tomate', asignatura: 'b' });
    expect(anadirBloque([], 'descanso')[0]).toMatchObject({ inicio: '18:00', fin: '18:05', tipo: 'descanso' });
    expect(quitarBloque(dia, 0)).toEqual([dia[1]]);
  });

  it('copia el día a los días del alcance elegido sin tocar los demás', () => {
    const semana = Array.from({ length: 7 }, (_, i) => [T(`0${i}:00`, `0${i}:25`)]);
    const nuevo = [T('20:00', '20:25')];
    const r = aplicarA(semana, 6, nuevo, ALCANCES.finde);
    expect(r[5]).toEqual(nuevo);
    expect(r[6]).toEqual(nuevo);
    expect(r[0]).toBe(semana[0]);
    expect(aplicarA(semana, 2, nuevo, ALCANCES.dia).filter((d) => d === nuevo)).toHaveLength(1);
  });
});
