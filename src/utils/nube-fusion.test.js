import { describe, expect, it } from 'vitest';
import { CLAVES } from '../data/config.js';
import { fusionarClave } from './nube-fusion.js';

describe('unir navegador y nube sin perder nada', () => {
  it('junta tomates de los dos lados sin repetir (gana lo local si coincide el id)', () => {
    const local = [{ id: 'a', inicio: 2, nota: 'nueva' }, { id: 'b', inicio: 3 }];
    const remoto = [{ id: 'a', inicio: 2, nota: '' }, { id: 'c', inicio: 1 }];
    const unidos = fusionarClave(CLAVES.tomates, local, remoto);
    expect(unidos.map((t) => t.id)).toEqual(['c', 'a', 'b']);
    expect(unidos[1].nota).toBe('nueva');
  });

  it('si un lado está vacío, se queda el otro', () => {
    expect(fusionarClave(CLAVES.tomates, null, [{ id: 'x' }])).toEqual([{ id: 'x' }]);
    expect(fusionarClave(CLAVES.objetivos, { codigo: 3 }, null)).toEqual({ codigo: 3 });
  });

  it('une las sesiones de conexión por inicio y conserva la activa', () => {
    const r = fusionarClave(CLAVES.conexion, { activa: 9, sesiones: [{ inicio: 1, fin: 2 }] }, { activa: null, sesiones: [{ inicio: 5, fin: 6 }] });
    expect(r).toEqual({ activa: 9, sesiones: [{ inicio: 1, fin: 2 }, { inicio: 5, fin: 6 }] });
  });

  it('objetos: junta claves y gana lo local; histórico: el más avanzado; cierre: el último', () => {
    expect(fusionarClave(CLAVES.ritual, { d1: 'L' }, { d1: 'R', d2: 'R' })).toEqual({ d1: 'L', d2: 'R' });
    expect(fusionarClave(CLAVES.historico, { hasta: 1 }, { hasta: 5 })).toEqual({ hasta: 5 });
    expect(fusionarClave(CLAVES.cierre, 10, 20)).toBe(20);
    expect(fusionarClave(CLAVES.celebrados, ['a'], ['b', 'a'])).toEqual(['b', 'a']);
  });
});
