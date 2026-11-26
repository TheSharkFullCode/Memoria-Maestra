/* Lectura y escritura segura en localStorage (puede fallar en modo privado o sin espacio). */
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
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin espacio o sin permiso: la app sigue funcionando en memoria.
  }
}

/** Identificador único para tomates y fichas */
export const crearId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
