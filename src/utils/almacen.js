/* Lectura y escritura segura en localStorage (puede fallar en modo privado o sin espacio). */
let oyente = null;

/** Quien quiera enterarse de cada guardado (la cola que sube los cambios a la nube) */
export const escucharGuardados = (funcion) => {
  oyente = funcion;
};

export function leer(clave, porDefecto) {
  try {
    const texto = localStorage.getItem(clave);
    return texto == null ? porDefecto : JSON.parse(texto);
  } catch {
    return porDefecto;
  }
}

export function guardar(clave, valor) {
  try {
    const texto = JSON.stringify(valor);
    if (localStorage.getItem(clave) === texto) return;
    localStorage.setItem(clave, texto);
  } catch {
    // Sin espacio o sin permiso: la app sigue funcionando en memoria.
  }
  oyente?.(clave);
}

/** Identificador único para tomates y fichas */
export const crearId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
