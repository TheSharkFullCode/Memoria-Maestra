/* Todo lo que se mide de una semana (lunes a domingo) con tu ritmo real. Funciones puras. */
import { MIN_POR_TOMATE } from '../data/config.js';
import { META_DIA } from '../data/juego.js';
import { porcentajeFoco } from './conexion.js';
import { conFoco, diasConEstado } from './estado-dia.js';
import { minutosConexion, minutosPorModo, sumaMinutos } from './estadisticas.js';
import { diasSemana, sumarDias } from './fechas.js';

/** Margen sobre el reto para que la barra de un día redondo no toque el techo del medidor */
const MARGEN_ESCALA = 1.2;
const ESCALA_MINIMA = META_DIA.reto * MIN_POR_TOMATE * MARGEN_ESCALA;
const minutosEntre = (tomates, desde, hasta) => sumaMinutos(minutosPorModo(tomates, desde, hasta));

/**
 * La semana que empieza en «lunes»: días, tomates, meta real, conexión, aprovechamiento, comparación con la anterior,
 * la escala del medidor (minutos que llenan una barra) y la altura (%) de sus líneas de mínimo y reto.
 */
export function panelSemana({ tomates, sesiones, lunes, ahora }) {
  const fin = sumarDias(lunes, 7);
  const dias = diasConEstado(tomates, diasSemana(lunes), ahora);
  const minutos = minutosEntre(tomates, lunes, fin);
  const conexion = minutosConexion(sesiones, lunes, fin, ahora);
  const anterior = minutosEntre(tomates, sumarDias(lunes, -7), lunes);
  const escala = Math.max(ESCALA_MINIMA, ...dias.map((d) => d.minutos));
  const alto = (n) => Math.min(100, ((n * MIN_POR_TOMATE) / escala) * 100);
  return {
    dias,
    minutos,
    tomates: minutos / MIN_POR_TOMATE,
    diasConFoco: dias.filter((d) => conFoco(d.estado)).length,
    conexion,
    aprovechamiento: porcentajeFoco(minutos, conexion),
    meta: { minimo: META_DIA.minimo * 7, reto: META_DIA.reto * 7 },
    porDia: META_DIA,
    diferencia: (minutos - anterior) / MIN_POR_TOMATE,
    escala,
    lineas: { minimo: alto(META_DIA.minimo), reto: alto(META_DIA.reto) },
  };
}
