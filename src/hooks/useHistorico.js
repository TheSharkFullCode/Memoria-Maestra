import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { VACIO } from '../utils/esfuerzo.js';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Tu esfuerzo de las semanas ya cerradas: { minutos, completos, dias, rituales, objetivos, hasta }.
 * El cierre semanal lo suma aquí antes de limpiar el navegador, así tus horas nunca se pierden.
 */
export function useHistorico() {
  const [historico, setHistorico] = useLocalStorage(CLAVES.historico, { ...VACIO, hasta: 0 });
  return useMemo(() => ({ historico, restaurarHistorico: setHistorico }), [historico, setHistorico]);
}
