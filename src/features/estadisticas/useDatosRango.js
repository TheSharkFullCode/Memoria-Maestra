import { useMemo } from 'react';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { conexionPorDia } from '../../utils/conexion.js';
import { tomateEnCurso } from '../../utils/diario.js';
import { contarCompletos, minutosConexion, minutosPorDia, minutosPorModo, sumaMinutos } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import { mapaHoras } from '../../utils/mapa-horas.js';
import { aMinutos } from '../../utils/tiempo.js';
import { duracionTomate } from '../../utils/tramos.js';

/**
 * Todos los cálculos de un periodo, en vivo: cuentan también los minutos del tomate que está en marcha (se recalcula
 * con «ahora»). Cada día lleva su foco, sus tomates completos y su tiempo conectado.
 */
export function useDatosRango(rango, ahora) {
  const { tomates: guardados, sesiones } = useRegistro();
  const { estado } = usePomodoro();

  return useMemo(() => {
    const { desde, hasta, dias } = rango;
    const enCurso = estado.fase === 'foco' && estado.tomate ? tomateEnCurso(estado.tomate, ahora) : null;
    const tomates = enCurso ? [...guardados, enCurso] : guardados;
    const porModo = minutosPorModo(tomates, desde, hasta);
    const conectado = conexionPorDia(sesiones, dias, ahora);
    const porDia = minutosPorDia(tomates, dias).map((d, i) => ({ ...d, conexion: conectado[i].minutos, completos: contarCompletos(guardados, d.dia, sumarDias(d.dia, 1)) }));
    const mejorDia = porDia.reduce((mejor, d) => (d.total > mejor.total ? d : mejor), porDia[0]);
    return {
      porModo,
      porDia,
      mejorDia,
      total: sumaMinutos(porModo),
      completos: contarCompletos(guardados, desde, hasta),
      conexion: minutosConexion(sesiones, desde, hasta, ahora),
      mapa: mapaHoras(tomates, desde, hasta),
      enMarcha: enCurso && enCurso.inicio >= +desde && enCurso.inicio < +hasta ? aMinutos(duracionTomate(enCurso)) : 0,
      actualizado: ahora,
    };
  }, [guardados, sesiones, estado.fase, estado.tomate, rango, ahora]);
}
