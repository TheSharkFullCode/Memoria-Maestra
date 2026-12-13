import { beforeEach, describe, expect, it } from 'vitest';
import { faseInicial, olvidarSinNube, recordarSinNube } from './nube-local.js';

const memoria = new Map();
globalThis.localStorage = {
  getItem: (k) => (memoria.has(k) ? memoria.get(k) : null),
  setItem: (k, v) => memoria.set(k, String(v)),
  removeItem: (k) => memoria.delete(k),
};

describe('recordar «Seguir sin nube»', () => {
  beforeEach(() => memoria.clear());

  it('sin sesión ni elección, pide entrar', () => expect(faseInicial(null)).toBe('entrar'));
  it('con sesión, sincroniza', () => expect(faseInicial({ token: 'x' })).toBe('sincronizando'));
  it('si eligió seguir sin nube, abre la web directamente al recargar', () => {
    recordarSinNube();
    expect(faseInicial(null)).toBe('local');
    olvidarSinNube();
    expect(faseInicial(null)).toBe('entrar');
  });
});
