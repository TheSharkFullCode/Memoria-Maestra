import { useMemo } from 'react';
import { desglosePuntos, diamantes, fuegoDeRacha, mejorRacha } from '../utils/tesoros.js';
import { useRegistro } from './useRegistro.js';

/** Los tesoros de tu carrera a partir del juego: diamantes, fuego de la racha, mejor racha y los puntos de la semana por partes */
export function useTesoros(juego) {
  const { tomates } = useRegistro();
  return useMemo(
    () => ({
      diamantes: diamantes(juego.total.minutos),
      fuego: fuegoDeRacha(juego.racha),
      mejorRacha: Math.max(juego.racha, mejorRacha(tomates)),
      desglose: desglosePuntos(juego.semana),
    }),
    [juego, tomates],
  );
}
