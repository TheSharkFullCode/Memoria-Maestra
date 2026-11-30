import { describe, expect, it } from 'vitest';
import { podar, tocaCierre, ultimoCierre } from './cierre.js';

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

  it('se queda la semana que se cierra y la nueva; borra lo anterior', () => {
    const viejo = { fin: fecha('2026-11-20T10:00:00') };
    const domingo = { fin: fecha('2026-11-29T19:00:00') };
    const abierta = { fin: null };
    const { tomates, sesiones } = podar([viejo, domingo], [viejo, abierta], DOM_21);
    expect(tomates).toEqual([domingo]);
    expect(sesiones).toEqual([abierta]);
  });
});
