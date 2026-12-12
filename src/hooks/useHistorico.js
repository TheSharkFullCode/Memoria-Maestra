import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { VACIO } from '../utils/esfuerzo.js';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Tu esfuerzo de las semanas ya cerradas: { minutos, completos, dias, rituales, objetivos, hasta }.
 * Guarda lo de las semanas que se borraron del navegador antes de la v2 (desde la v2 ya no se borra nada).
 */
export function useHistorico() {
  const [historico, setHistorico] = useLocalStorage(CLAVES.historico, { ...VACIO, hasta: 0 });
  return useMemo(() => ({ historico, restaurarHistorico: setHistorico }), [historico, setHistorico]);
}
