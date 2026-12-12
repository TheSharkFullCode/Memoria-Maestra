import { useMemo } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import { contarCompletos, minutosConexion, minutosPorDia, minutosPorModo, sumaMinutos } from '../../utils/estadisticas.js';
import { mapaHoras } from '../../utils/mapa-horas.js';
import { conexionPorDia } from '../../utils/conexion.js';

/** Todos los cálculos de un periodo, hechos una sola vez (useMemo) */
export function useDatosRango(rango, ahora) {
  const { tomates, sesiones } = useRegistro();

  return useMemo(() => {
    const { desde, hasta, dias } = rango;
    const porModo = minutosPorModo(tomates, desde, hasta);
    const conectado = conexionPorDia(sesiones, dias, ahora);
    const porDia = minutosPorDia(tomates, dias).map((d, i) => ({ ...d, conexion: conectado[i].minutos }));
    const mejorDia = porDia.reduce((mejor, d) => (d.total > mejor.total ? d : mejor), porDia[0]);
    return {
      porModo,
      porDia,
      mejorDia,
      total: sumaMinutos(porModo),
      completos: contarCompletos(tomates, desde, hasta),
      conexion: minutosConexion(sesiones, desde, hasta, ahora),
      mapa: mapaHoras(tomates, desde, hasta),
    };
  }, [tomates, sesiones, rango, ahora]);
}
