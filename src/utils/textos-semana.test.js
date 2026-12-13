import { describe, expect, it } from 'vitest';
import { cifraTomates, textoDiferencia, textoMeta, textoPuntosFaltan, textoUltimaVez } from './textos-semana.js';

const meta = { minimo: 7, reto: 14 };

describe('textos de la semana', () => {
  it('dice cuánto falta para el mínimo, o qué meta se cumplió', () => {
    expect(textoMeta({ tomates: 3, meta }, true)).toBe('Te faltan 4 tomates para el mínimo de la semana.');
    expect(textoMeta({ tomates: 6.2, meta }, true)).toBe('Te falta 1 tomate para el mínimo de la semana.');
    expect(textoMeta({ tomates: 3, meta }, false)).toBe('Faltaron 4 tomates para el mínimo.');
    expect(textoMeta({ tomates: 8, meta }, true)).toBe('Mínimo cumplido. El reto está en 14.');
    expect(textoMeta({ tomates: 14, meta }, false)).toBe('Reto de la semana cumplido.');
  });

  it('compara con la semana anterior', () => {
    expect(textoDiferencia(1.24)).toBe('+1,2 tomates más que la semana anterior');
    expect(textoDiferencia(-1)).toBe('1 tomate menos que la semana anterior');
    expect(textoDiferencia(0.04)).toBe('Igual que la semana anterior');
  });

  it('cuándo tocaste una asignatura por última vez', () => {
    expect([0, 1, 5, null].map(textoUltimaVez)).toEqual(['Hoy', 'Ayer', 'Hace 5 días', 'Aún sin empezar']);
  });
  it('la cifra de tomates nunca redondea hacia arriba y los puntos van en singular o plural', () => {
    expect([cifraTomates(6.96), cifraTomates(7), cifraTomates(0.2)]).toEqual(['6,9', '7', '0,2']);
    expect([textoPuntosFaltan(1), textoPuntosFaltan(47)]).toEqual(['1 punto', '47 puntos']);
  });
});
