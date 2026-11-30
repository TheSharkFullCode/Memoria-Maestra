import { useMemo } from 'react';
import { claveDia, indiceDia, inicioDia, inicioSemana } from '../utils/fechas.js';
import { autoDelDia, estadoRitual, semanaRitual } from '../utils/ritual.js';
import { useAhora } from './useAhora.js';
import { useRitual } from './useContenido.js';
import { useRegistro } from './useRegistro.js';

/** El ritual de hoy: pasos hechos, el siguiente, tu porqué y qué días de la semana lo completaste */
export function useMiRitual() {
  const pasos = useRitual();
  const { ritual, tomates, marcarPaso, escribirPorque } = useRegistro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const hoy = inicioDia(ahora);
    const delDia = ritual[claveDia(hoy)] ?? {};
    return {
      ...estadoRitual(pasos, delDia, autoDelDia(tomates, hoy, delDia)),
      porque: delDia.porque ?? '',
      semana: semanaRitual(pasos, ritual, tomates, inicioSemana(hoy)),
      indiceHoy: indiceDia(hoy),
      marcar: (id) => marcarPaso(hoy, id),
      escribir: (texto) => escribirPorque(hoy, texto),
    };
  }, [pasos, ritual, tomates, ahora, marcarPaso, escribirPorque]);
}
