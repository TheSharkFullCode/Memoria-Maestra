import { describe, expect, it } from 'vitest';
import { crearLogros } from './logros.js';

const base = { cumplidos: [], veredicto: 'camino', nivel: { numero: 1 }, lunes: new Date(2026, 10, 30), hoy: new Date(2026, 11, 1) };

describe('logros', () => {
  it('sin nada cumplido no hay nada que celebrar', () => {
    expect(crearLogros(base)).toEqual([]);
  });

  it('una copa por objetivo, el día ganado y la subida de nivel, cada uno con su clave', () => {
    const logros = crearLogros({
      ...base,
      cumplidos: [{ modo: { id: 'codigo', nombre: 'Código' }, objetivo: 15 }],
      veredicto: 'ganado',
      ritualHoy: true,
      total: { minutos: 1300 },
      nivel: { numero: 2, nombre: 'Constante', pieza: 'fuego' },
    });
    expect(logros.map((l) => l.clave)).toEqual(['obj:2026-11-30:codigo', 'dia:2026-12-1', 'ritual:2026-12-1', 'horas:20', 'nivel:2']);
  });
});
