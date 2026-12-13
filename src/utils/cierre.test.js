import { describe, expect, it } from 'vitest';
import { accionCierre, tocaCierre, ultimoCierre } from './cierre.js';

const fecha = (texto) => +new Date(texto);
const DOM_21 = fecha('2026-11-29T21:00:00');

describe('cierre semanal', () => {
  it('el último cierre es el domingo más reciente a las 21:00', () => {
    expect(ultimoCierre(fecha('2026-11-30T19:00:00'))).toBe(DOM_21);
    expect(ultimoCierre(fecha('2026-11-29T21:30:00'))).toBe(DOM_21);
    expect(ultimoCierre(fecha('2026-11-29T20:59:00'))).toBe(fecha('2026-11-22T21:00:00'));
  });

  it('toca cerrar si nunca se hizo o si el último es antiguo', () => {
    const ahora = fecha('2026-11-30T10:00:00');
    expect(tocaCierre(null, ahora)).toBe(true);
    expect(tocaCierre(fecha('2026-11-22T21:00:00'), ahora)).toBe(true);
    expect(tocaCierre(DOM_21, ahora)).toBe(false);
  });

  it('sin tomates no descarga nada: solo marca el cierre como hecho', () => {
    const ahora = fecha('2026-11-30T10:00:00');
    expect(accionCierre(null, ahora, () => [])).toBe('marcar');
    expect(accionCierre(null, ahora, () => [{ id: 'a' }])).toBe('descargar');
    expect(accionCierre(DOM_21, ahora, () => { throw new Error('no debe leer'); })).toBe('nada');
  });
});
