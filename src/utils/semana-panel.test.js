import { describe, expect, it } from 'vitest';
import { asignaturasSemana } from './asignaturas-semana.js';
import { estadoDia } from './estado-dia.js';
import { panelSemana } from './semana-panel.js';

const MIN = 60_000;
const LUNES = new Date(2026, 11, 7);
const tomate = (dia, minutos, asignatura = 'a', hora = 18) => {
  const inicio = +new Date(2026, 11, dia, hora);
  const fin = inicio + minutos * MIN;
  return { id: `${dia}-${hora}-${asignatura}`, inicio, fin, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin }] };
};

describe('estado de un día según su foco', () => {
  it('reto con 2 tomates, mínimo con 1, algo con 5 min y vacío con menos', () => {
    expect([estadoDia(50), estadoDia(25), estadoDia(5), estadoDia(4), estadoDia(0)]).toEqual(['reto', 'minimo', 'algo', 'vacio', 'vacio']);
  });
});

describe('panel de la semana', () => {
  const ahora = +new Date(2026, 11, 10, 12); // jueves
  const tomates = [tomate(7, 50), tomate(8, 25), tomate(9, 3), tomate(1, 25)];
  const sesiones = [{ inicio: +new Date(2026, 11, 7, 17), fin: +new Date(2026, 11, 7, 19) }];
  const p = panelSemana({ tomates, sesiones, lunes: LUNES, ahora });

  it('marca cada día: pasados por su foco, hoy sin foco como «hoy» y el resto como futuro', () => {
    expect(p.dias.map((d) => d.estado)).toEqual(['reto', 'minimo', 'vacio', 'hoy', 'futuro', 'futuro', 'futuro']);
  });

  it('suma los tomates de 25 min, los días con foco y cuánto del tiempo conectado fue foco', () => {
    expect(p.tomates).toBeCloseTo(78 / 25);
    expect(p.diasConFoco).toBe(2);
    expect(p.conexion).toBe(120);
    expect(p.aprovechamiento).toBe(65);
  });

  it('meta real: 7 tomates de mínimo y 14 de reto, y la diferencia con la semana anterior', () => {
    expect(p.meta).toEqual({ minimo: 7, reto: 14 });
    expect(p.diferencia).toBeCloseTo(78 / 25 - 1);
    expect(p.escala).toBe(60);
    expect(p.lineas.minimo).toBeCloseTo((25 / 60) * 100);
    expect(p.lineas.reto).toBeCloseTo((50 / 60) * 100);
  });
});

describe('asignaturas de la semana', () => {
  const lista = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const ahora = +new Date(2026, 11, 10, 12);
  const r = asignaturasSemana([tomate(7, 50, 'a'), tomate(9, 25, 'a'), tomate(3, 25, 'b'), tomate(8, 10, '')], lista, LUNES, ahora);

  it('minutos de la semana, porcentaje frente a la que más y días desde la última vez', () => {
    expect(r.filas.map((f) => [f.asignatura.id, f.minutos, f.porcentaje, f.diasDesde])).toEqual([
      ['a', 75, 100, 1],
      ['b', 0, 0, 7],
      ['c', 0, 0, null],
    ]);
    expect(r.otras).toBe(10);
  });

  it('la más olvidada es la que nunca tocaste o la que lleva más días sin tocar', () => {
    expect(r.olvidada.asignatura.id).toBe('c');
  });
});
