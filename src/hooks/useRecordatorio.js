import { useMemo } from 'react';
import { FRASES } from '../data/frases.js';
import { fraseAlAzar, poolRecordatorio } from '../utils/mis-frases.js';
import { useAhora } from './useAhora.js';
import { useRegistro } from './useRegistro.js';

/**
 * La frase de recordatorio de un tomate (o del último cumplido si no se indica).
 * Cambia con cada tomate. Si hoy no escribiste frase, también salen las de Brian Tracy.
 */
export function useRecordatorio(tomateId) {
  const { misFrases, tomates } = useRegistro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const ultimo = tomates.filter((t) => t.completo).sort((a, b) => b.fin - a.fin)[0];
    const semilla = tomateId ?? ultimo?.id ?? 'inicio';
    return fraseAlAzar(poolRecordatorio(misFrases, FRASES, ahora), semilla);
  }, [misFrases, tomates, ahora, tomateId]);
}
