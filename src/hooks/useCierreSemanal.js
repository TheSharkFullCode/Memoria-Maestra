import { useEffect, useEffectEvent, useState } from 'react';
import { CLAVES } from '../data/config.js';
import { leer } from '../utils/almacen.js';
import { tocaCierre, ultimoCierre } from '../utils/cierre.js';
import { crearCopia } from '../utils/copia.js';
import { descargarArchivo, nombreCopia } from '../utils/descarga.js';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Cada domingo a las 21:00 descarga sola la copia de la semana (si la web estaba cerrada, al abrirla).
 * Ya NO borra nada del navegador: desde la v2 todo vive también en la nube (Supabase) y el historial
 * se conserva entero. El histórico antiguo (mm:historico) se queda como estaba y se sigue sumando.
 */
export function useCierreSemanal() {
  const [hecho, setHecho] = useLocalStorage(CLAVES.cierre, null);
  const [aviso, setAviso] = useState('');

  const comprobar = useEffectEvent(() => {
    const ahora = Date.now();
    if (!tocaCierre(hecho, ahora)) return;
    const cierre = ultimoCierre(ahora);
    const nombre = nombreCopia(cierre, 'memoria-maestra-semana');
    descargarArchivo(crearCopia(leer), nombre);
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
