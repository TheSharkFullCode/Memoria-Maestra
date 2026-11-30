import { describe, expect, it } from 'vitest';
import { anadirFrase, fraseAlAzar, poolRecordatorio, quitarFrase, yaGuardada } from './mis-frases.js';

const UNA = [{ id: 'a', texto: 'Los sueños se cumplen si estoy dispuesto a pagar el precio.', creada: 1 }];

describe('mis frases', () => {
  it('añade al principio, limpia espacios y pone mayúscula', () => {
    const lista = anadirFrase(UNA, '  hoy   gano el día  ', 'b', 2);
    expect(lista[0]).toEqual({ id: 'b', texto: 'Hoy gano el día', creada: 2 });
    expect(lista).toHaveLength(2);
  });

  it('no guarda frases vacías ni repetidas', () => {
    expect(anadirFrase(UNA, '  ', 'b', 2)).toBe(UNA);
    expect(anadirFrase(UNA, 'los SUEÑOS se cumplen si estoy dispuesto a pagar el precio.', 'b', 2)).toBe(UNA);
    expect(yaGuardada(UNA, 'Los sueños  se cumplen si estoy dispuesto a pagar el precio.')).toBe(true);
  });

  it('quita una frase y elige siempre la misma para el mismo tomate', () => {
    const lista = anadirFrase(UNA, 'Disciplina diaria', 'b', 2);
    expect(quitarFrase(lista, 'a')).toHaveLength(1);
    expect(fraseAlAzar(lista, 'tomate-1')).toBe(fraseAlAzar(lista, 'tomate-1'));
    expect(fraseAlAzar([], 'x')).toBeNull();
    const vistas = new Set(['t1', 't2', 't3', 't4', 't5', 't6'].map((s) => fraseAlAzar(lista, s).id));
    expect(vistas.size).toBe(2);
  });

  it('si hoy no escribiste frase, el recordatorio mezcla las tuyas con las de Brian Tracy', () => {
    const tracy = [{ texto: 'Haz lo que sea, pero empieza.' }];
    const hoy = +new Date(2026, 10, 30, 21);
    expect(poolRecordatorio(UNA, tracy, hoy).map((f) => f.autor)).toEqual(['Tu frase', 'Brian Tracy']);
    const nueva = anadirFrase(UNA, 'Hoy entreno mi memoria', 'b', hoy - 1000);
    expect(poolRecordatorio(nueva, tracy, hoy).map((f) => f.autor)).toEqual(['Tu frase', 'Tu frase']);
  });
});
