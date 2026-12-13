import { useEffect, useEffectEvent, useState } from 'react';
import { CLAVES } from '../data/config.js';
import { leer } from '../utils/almacen.js';
import { accionCierre, ultimoCierre } from '../utils/cierre.js';
import { crearCopia } from '../utils/copia.js';
import { descargarArchivo, nombreCopia } from '../utils/descarga.js';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Cada domingo a las 21:00 descarga sola la copia de la semana (si la web estaba cerrada, al abrirla).
 * Si el navegador no tiene ningún tomate, no descarga un archivo vacío: solo marca el cierre como hecho.
 * Ya NO borra nada del navegador: desde la v2 todo vive también en la nube (Supabase) y el historial
 * se conserva entero. El histórico antiguo (mm:historico) se queda como estaba y se sigue sumando.
 */
export function useCierreSemanal() {
  const [hecho, setHecho] = useLocalStorage(CLAVES.cierre, null);
  const [aviso, setAviso] = useState('');

  const comprobar = useEffectEvent(() => {
    const ahora = Date.now();
    const accion = accionCierre(hecho, ahora, () => leer(CLAVES.tomates, []));
    if (accion === 'nada') return;
    const cierre = ultimoCierre(ahora);
    setHecho(cierre);
    if (accion === 'marcar') return;
    const nombre = nombreCopia(cierre, 'memoria-maestra-semana');
    descargarArchivo(crearCopia(leer), nombre);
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
