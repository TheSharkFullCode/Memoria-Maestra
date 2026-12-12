/* La cola de subida: cada cambio guardado en el navegador se sube a la nube (juntando los de 2 segundos). */
import { CLAVES } from '../data/config.js';
import { NUBE } from '../data/nube.js';
import { escucharGuardados, leer } from './almacen.js';
import { subirFilas } from './nube-datos.js';

const SINCRONIZADAS = new Set(Object.values(CLAVES));
const pendientes = new Set();
let temporizador = null;
let avisar = () => {};

async function vaciar() {
  clearTimeout(temporizador);
  if (pendientes.size === 0) return;
  const claves = [...pendientes];
  pendientes.clear();
  try {
    await subirFilas(claves.map((clave) => ({ clave, valor: leer(clave, null) })).filter((f) => f.valor != null));
    if (pendientes.size === 0) avisar('guardado');
  } catch {
    claves.forEach((c) => pendientes.add(c));
    avisar('error');
    temporizador = setTimeout(vaciar, NUBE.reintento);
  }
}

function alGuardar(clave) {
  if (!SINCRONIZADAS.has(clave)) return;
  pendientes.add(clave);
  avisar('pendiente');
  clearTimeout(temporizador);
  temporizador = setTimeout(vaciar, NUBE.esperaSubida);
}

const alOcultar = () => document.visibilityState === 'hidden' && vaciar();

/** Empieza a subir cada cambio. «aviso» recibe 'pendiente' | 'guardado' | 'error' */
export function activarCola(aviso) {
  avisar = aviso;
  escucharGuardados(alGuardar);
  document.addEventListener('visibilitychange', alOcultar);
}

export function desactivarCola() {
  escucharGuardados(null);
  document.removeEventListener('visibilitychange', alOcultar);
  avisar = () => {};
}
