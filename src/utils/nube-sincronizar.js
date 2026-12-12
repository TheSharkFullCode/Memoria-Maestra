/*
 * Al entrar: une lo de este navegador con lo de la nube y sube el resultado.
 * La PRIMERA vez descarga antes una copia completa (.json) de todo lo que tenías: no se pierde ni un dato.
 */
import { CLAVES } from '../data/config.js';
import { NUBE } from '../data/nube.js';
import { guardar, leer } from './almacen.js';
import { crearCopia } from './copia.js';
import { descargarArchivo, nombreCopia } from './descarga.js';
import { bajarTodo, subirFilas } from './nube-datos.js';
import { fusionarClave } from './nube-fusion.js';

async function sincronizar() {
  if (!leer(NUBE.claveMigrada, false)) {
    descargarArchivo(crearCopia(leer), nombreCopia(Date.now(), 'memoria-maestra-antes-de-la-nube'));
  }
  const remotas = Object.fromEntries((await bajarTodo()).map((f) => [f.clave, f.valor]));
  const filas = [];
  for (const clave of Object.values(CLAVES)) {
    const valor = fusionarClave(clave, leer(clave, null), remotas[clave] ?? null);
    if (valor == null) continue;
    guardar(clave, valor);
    filas.push({ clave, valor });
  }
  await subirFilas(filas);
  guardar(NUBE.claveMigrada, true);
}

let enCurso = null;

/** Sincroniza una sola vez aunque se llame dos veces seguidas (StrictMode) */
export const sincronizarTodo = () =>
  (enCurso ??= sincronizar().finally(() => {
    enCurso = null;
  }));
