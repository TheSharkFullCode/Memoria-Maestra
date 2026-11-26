import { describe, expect, it } from 'vitest';
import { DURACION, MINUTO } from '../data/config.js';
import { ESTADO_INICIAL, cambiarModo, empezarFoco, pausar, reanudar } from './pomodoro.js';
import { parar, terminarFoco } from './pomodoro-fin.js';

const t0 = 1_000_000;

describe('pomodoro', () => {
  it('cambiar de modo a mitad del tomate abre un tramo nuevo', () => {
    let e = empezarFoco({ ...ESTADO_INICIAL, modo: 'codigo' }, t0, 'x');
    e = cambiarModo(e, 'estudiar', t0 + 10 * MINUTO);
    const { guardar, estado } = terminarFoco(e);
    expect(guardar.tramos.map((t) => t.modo)).toEqual(['codigo', 'estudiar']);
    expect(guardar.tramos[1].fin).toBe(t0 + DURACION.foco);
    expect(estado.fase).toBe('descanso');
  });

  it('la pausa no cuenta como tiempo de foco', () => {
    let e = empezarFoco(ESTADO_INICIAL, t0, 'x');
    e = pausar(e, t0 + 5 * MINUTO);
    e = reanudar(e, t0 + 15 * MINUTO);
    expect(e.finEn).toBe(t0 + 35 * MINUTO);
    expect(e.tomate.tramos).toHaveLength(2);
  });

  it('cada 4 tomates el descanso es largo', () => {
    const e = empezarFoco({ ...ESTADO_INICIAL, ciclo: 3 }, t0, 'x');
    expect(terminarFoco(e).estado.largo).toBe(true);
  });

  it('parar antes de 1 minuto no guarda nada', () => {
    const e = empezarFoco(ESTADO_INICIAL, t0, 'x');
    expect(parar(e, t0 + 30_000).guardar).toBeNull();
    expect(parar(e, t0 + 10 * MINUTO).guardar.completo).toBe(false);
  });
});
