import { describe, expect, it } from 'vitest';
import { fusionar, leerCopia } from './copia.js';

describe('copia de seguridad', () => {
  it('recuperar suma lo de la copia sin repetir ni borrar lo actual', () => {
    const actuales = [{ id: 'b', inicio: 2 }];
    const copia = [{ id: 'a', inicio: 1 }, { id: 'b', inicio: 2 }];
    expect(fusionar(actuales, copia)).toEqual([{ id: 'a', inicio: 1 }, { id: 'b', inicio: 2 }]);
  });

  it('las sesiones se reconocen por su inicio', () => {
    expect(fusionar([{ inicio: 5 }], [{ inicio: 5 }, { inicio: 9 }], 'inicio')).toHaveLength(2);
  });

  it('rechaza archivos que no son de la app', () => {
    expect(() => leerCopia('{"app":"otra"}')).toThrow();
  });
});
