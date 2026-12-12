import { useMemo } from 'react';
import { MIN_POR_TOMATE } from '../data/config.js';
import { FRASES } from '../data/frases.js';
import { copasAcumuladas } from '../utils/copas.js';
import { contarEsfuerzo, esfuerzoTotal, puntosDe } from '../utils/esfuerzo.js';
import { indiceDia } from '../utils/fechas.js';
import { diasRacha, fraseDelDia, nivel, rachaActiva, veredictoHoy } from '../utils/juego.js';
import { semanaRitual } from '../utils/ritual.js';
import { useAhora } from './useAhora.js';
import { useModos, useRitual } from './useContenido.js';
import { useRegistro } from './useRegistro.js';
import { useResumenSemana } from './useResumenSemana.js';

/** Todo el juego calculado una vez: tu carrera acumulada, la semana, la racha y cómo va hoy */
export function useJuego() {
  const resumen = useResumenSemana();
  const { tomates, ritual, objetivos, historico } = useRegistro();
  const pasos = useRitual();
  const modos = useModos();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const datos = { tomates, ritual, pasos, modos, objetivos };
    const total = esfuerzoTotal(historico, datos);
    const semana = contarEsfuerzo(datos, +resumen.lunes);
    const puntos = puntosDe(total);
    const rituales = semanaRitual(pasos, ritual, tomates, resumen.lunes);
    const metaDia = (resumen.progresos.reduce((s, p) => s + p.objetivo, 0) * MIN_POR_TOMATE) / 7;
    return {
      ...resumen,
      copas: copasAcumuladas(modos, tomates),
      total,
      semana,
      puntos,
      puntosSemana: puntosDe(semana),
      nivel: nivel(puntos),
      racha: rachaActiva(tomates, ahora),
      ritualHoy: rituales[indiceDia(ahora)],
      dias: diasRacha(tomates, resumen.lunes, ahora),
      metaDia,
      veredicto: veredictoHoy(resumen.minutosHoy, metaDia),
      frase: fraseDelDia(FRASES, ahora),
      hoy: ahora,
    };
  }, [resumen, tomates, ritual, objetivos, historico, pasos, modos, ahora]);
}
