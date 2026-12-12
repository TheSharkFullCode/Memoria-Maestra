import { describe, expect, it } from 'vitest';
import { faltaObjetivo } from './objetivos.js';
import { proximoTomate } from './proximo-tomate.js';
import { veredictoDia, VEREDICTOS } from './veredicto-dia.js';

const L = [{ inicio: '18:00', fin: '18:25', tipo: 'tomate', asignatura: 'a' }];
const HORARIO = [L, L, L, L, L, [], []];

describe('próximo tomate, nota del día y lo que falta', () => {
  it('busca el próximo tomate hoy, mañana o el lunes', () => {
    expect(proximoTomate(HORARIO, 'a', new Date(2026, 11, 7, 17))).toEqual({ cuando: 'hoy', hora: '18:00' });
    expect(proximoTomate(HORARIO, 'a', new Date(2026, 11, 7, 19))).toEqual({ cuando: 'mañana', hora: '18:00' });
    expect(proximoTomate(HORARIO, 'a', new Date(2026, 11, 12, 10))).toEqual({ cuando: 'Lun', hora: '18:00' });
    expect(proximoTomate(HORARIO, 'x', new Date(2026, 11, 7))).toBeNull();
  });

  it('pone la nota del día según el horario y el foco', () => {
    expect(veredictoDia({ minutos: 30, hechos: 4, total: 4 })).toBe(VEREDICTOS.redondo);
    expect(veredictoDia({ minutos: 60, hechos: 1, total: 4 })).toBe(VEREDICTOS.bueno);
    expect(veredictoDia({ minutos: 5, hechos: 0, total: 4 })).toBe(VEREDICTOS.algo);
    expect(veredictoDia({ minutos: 0, hechos: 0, total: 0 })).toBe(VEREDICTOS.descanso);
  });

  it('calcula lo que falta para una copa', () => {
    expect(faltaObjetivo({ objetivo: 15, hechos: 6.8 }).tomates).toBeCloseTo(8.2);
    expect(faltaObjetivo({ objetivo: 5, hechos: 6 })).toEqual({ tomates: 0, minutos: 0 });
  });
});
