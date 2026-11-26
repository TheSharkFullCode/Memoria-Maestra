import { describe, expect, it } from 'vitest';
import { APRENDIDA, contarPorCaja, crearFicha, fichasDeHoy, responder } from './leitner.js';
import { modoQueToca, progresoObjetivos, ritmoDiario } from './objetivos.js';

describe('leitner', () => {
  const base = crearFicha({ pregunta: ' ¿map? ', respuesta: 'Array nuevo', truco: '' }, 0, 'f');

  it('acertar sube de caja y fallar vuelve a la 1', () => {
    const subida = responder(base, true, 0);
    expect(subida.caja).toBe(2);
    expect(responder({ ...subida, caja: 4 }, false, 0).caja).toBe(1);
    expect(base.pregunta).toBe('¿map?');
  });

  it('acertar en la caja 5 la da por aprendida', () => {
    const lista = [responder({ ...base, caja: 5 }, true, 0), base];
    expect(lista[0].caja).toBe(APRENDIDA);
    expect(fichasDeHoy(lista, 1)).toHaveLength(1);
    expect(contarPorCaja(lista)).toEqual([1, 0, 0, 0, 0, 1]);
  });
});

describe('objetivos', () => {
  const modos = [{ id: 'codigo', objetivo: 4 }, { id: 'ingles', objetivo: 2 }];
  const progreso = progresoObjetivos(modos, { codigo: 100, ingles: 25 }, {});

  it('pasa minutos a tomates y detecta cumplidos', () => {
    expect(progreso[0]).toMatchObject({ hechos: 4, cumplido: true });
    expect(progreso[1].porcentaje).toBe(50);
  });

  it('sugiere el modo más atrasado y el ritmo diario', () => {
    expect(modoQueToca(progreso).modo.id).toBe('ingles');
    expect(ritmoDiario(progreso[1], 2)).toBe(0.5);
  });
});
