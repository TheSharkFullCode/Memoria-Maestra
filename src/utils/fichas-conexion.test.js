import { describe, expect, it } from 'vitest';
import { conexionPorDia, porcentajeFoco } from './conexion.js';
import { fichasDelTema, pestanasTemas, temaDe } from './fichas-temas.js';
import { crearFicha } from './leitner.js';

describe('fichas por temas', () => {
  const vieja = { id: 'v', caja: 1, proxima: 0 };
  const nueva = crearFicha({ pregunta: 'p', respuesta: 'r', truco: '', tema: 'cascada' }, 0, 'n');

  it('las fichas sin tema van a General y se filtran por tema', () => {
    expect(temaDe(vieja)).toBe('general');
    expect(fichasDelTema([vieja, nueva], 'cascada')).toEqual([nueva]);
    expect(fichasDelTema([vieja, nueva], 'todas')).toHaveLength(2);
  });

  it('las pestañas dicen cuántas fichas tocan hoy en cada tema', () => {
    const p = pestanasTemas([{ id: 'cascada', corto: 'Cascada' }], [vieja, nueva], 10);
    expect(p.map((x) => x.texto)).toEqual(['Todas · 2', 'Cascada · 1', 'General · 1']);
  });
});

describe('conexión por día', () => {
  it('reparte las sesiones por días y calcula el % de foco', () => {
    const lunes = new Date(2026, 11, 7);
    const martes = new Date(2026, 11, 8);
    const sesiones = [{ inicio: +new Date(2026, 11, 7, 23), fin: +new Date(2026, 11, 8, 1) }];
    expect(conexionPorDia(sesiones, [lunes, martes], 0).map((d) => d.minutos)).toEqual([60, 60]);
    expect(porcentajeFoco(30, 60)).toBe(50);
    expect(porcentajeFoco(10, 0)).toBe(0);
  });
});
