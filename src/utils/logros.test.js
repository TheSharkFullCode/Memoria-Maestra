import { describe, expect, it } from 'vitest';
import { crearLogros } from './logros.js';

const base = { copas: [], veredicto: 'camino', nivel: { numero: 1 }, lunes: new Date(2026, 10, 30), hoy: new Date(2026, 11, 1) };

describe('logros', () => {
  it('sin nada cumplido no hay nada que celebrar', () => {
    expect(crearLogros(base)).toEqual([]);
  });

  it('una celebración por copa acumulada, el día ganado y la subida de nivel, cada uno con su clave', () => {
    const logros = crearLogros({
      ...base,
      copas: [{ modo: { id: 'codigo', nombre: 'Código' }, ganadas: [{ id: 'bronce', nombre: 'Bronce', medalla: '🥉', tomates: 5 }] }],
      veredicto: 'ganado',
      ritualHoy: true,
      total: { minutos: 1300 },
      nivel: { numero: 2, nombre: 'Constante', pieza: 'fuego' },
    });
    expect(logros.map((l) => l.clave)).toEqual(['copa:codigo:bronce', 'dia:2026-12-1', 'ritual:2026-12-1', 'horas:20', 'nivel:2']);
  });
});
