import { useMemo } from 'react';
import { MIN_POR_TOMATE } from '../data/config.js';
import { FRASES } from '../data/frases.js';
import { diasRacha, fraseDelDia, nivel, puntosSemana, rachaActiva, veredictoHoy } from '../utils/juego.js';
import { useAhora } from './useAhora.js';
import { useRegistro } from './useRegistro.js';
import { useResumenSemana } from './useResumenSemana.js';

/** Todo el juego de la semana calculado una vez: puntos, nivel, racha, días y cómo va hoy */
export function useJuego() {
  const resumen = useResumenSemana();
  const { tomates } = useRegistro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const cumplidos = resumen.progresos.filter((p) => p.cumplido);
    const racha = rachaActiva(tomates, ahora);
    const puntos = puntosSemana({
      minutos: resumen.minutosSemana,
      completos: resumen.completosSemana,
      cumplidos: cumplidos.length,
      racha,
    });
    const metaDia = (resumen.progresos.reduce((s, p) => s + p.objetivo, 0) * MIN_POR_TOMATE) / 7;
    return {
      ...resumen,
      cumplidos,
      racha,
      puntos,
      nivel: nivel(puntos),
      dias: diasRacha(tomates, resumen.lunes, ahora),
      metaDia,
      veredicto: veredictoHoy(resumen.minutosHoy, metaDia),
      frase: fraseDelDia(FRASES, ahora),
      hoy: ahora,
    };
  }, [resumen, tomates, ahora]);
}
