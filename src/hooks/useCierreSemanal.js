import { useEffect, useEffectEvent, useState } from 'react';
import { CLAVES } from '../data/config.js';
import { leer } from '../utils/almacen.js';
import { podar, tocaCierre, ultimoCierre } from '../utils/cierre.js';
import { crearCopia } from '../utils/copia.js';
import { acumular } from '../utils/esfuerzo.js';
import { inicioSemana } from '../utils/fechas.js';
import { useModos, useRitual } from './useContenido.js';
import { descargarArchivo, nombreCopia } from '../utils/descarga.js';
import { useLocalStorage } from './useLocalStorage.js';
import { useRegistro } from './useRegistro.js';

/**
 * Cada domingo a las 21:00 descarga sola la copia de la semana y limpia lo antiguo.
 * Si a esa hora la web estaba cerrada, lo hace en cuanto la abres.
 */
export function useCierreSemanal() {
  const registro = useRegistro();
  const pasos = useRitual();
  const modos = useModos();
  const [hecho, setHecho] = useLocalStorage(CLAVES.cierre, null);
  const [aviso, setAviso] = useState('');

  const comprobar = useEffectEvent(() => {
    const ahora = Date.now();
    if (!tocaCierre(hecho, ahora)) return;
    const cierre = ultimoCierre(ahora);
    const nombre = nombreCopia(cierre, 'memoria-maestra-semana');
    descargarArchivo(crearCopia(leer), nombre);
    const datos = { tomates: registro.tomates, ritual: registro.ritual, pasos, modos, objetivos: registro.objetivos };
    registro.restaurarHistorico((h) => acumular(h, datos, +inicioSemana(cierre)));
    const quedan = podar(registro.tomates, registro.sesiones, cierre);
    registro.restaurarTomates(quedan.tomates);
    registro.restaurarConexion({ activa: registro.activa, sesiones: quedan.sesiones.filter((s) => s.fin != null) });
    setHecho(cierre);
    setAviso(`Semana cerrada. Copia descargada: ${nombre}`);
  });

  useEffect(() => {
    const primera = setTimeout(comprobar, 1500);
    const id = setInterval(comprobar, 60_000);
    return () => {
      clearTimeout(primera);
      clearInterval(id);
    };
  }, []);

  return { aviso, cerrarAviso: () => setAviso('') };
}
