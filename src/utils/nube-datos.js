/* Leer y guardar las claves de Memoria Maestra en la tabla mm_almacen (una fila por clave y usuario). */
import { NUBE } from '../data/nube.js';
import { cabeceras, pedir } from './nube-api.js';
import { tokenValido } from './nube-sesion.js';

/** Todas tus filas: [{ clave, valor }] */
export async function bajarTodo() {
  const token = await tokenValido();
  return pedir(`/rest/v1/${NUBE.tabla}?select=clave,valor`, { headers: cabeceras(token) });
}

/** Crea o actualiza filas [{ clave, valor }] (upsert por usuario + clave) */
export async function subirFilas(filas) {
  if (filas.length === 0) return;
  const token = await tokenValido();
  const actualizado = new Date().toISOString();
  await pedir(`/rest/v1/${NUBE.tabla}?on_conflict=user_id,clave`, {
    method: 'POST',
    headers: { ...cabeceras(token), Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify(filas.map((f) => ({ ...f, actualizado }))),
  });
}
