/* Recuerda en este navegador que elegiste «Seguir sin nube», para no volver a pedir el login al recargar. */
const CLAVE = 'mm-nube:local';

function escribir(valor) {
  try {
    if (valor) localStorage.setItem(CLAVE, '1');
    else localStorage.removeItem(CLAVE);
  } catch {
    // Sin permiso: se volverá a preguntar al recargar.
  }
}

export const recordarSinNube = () => escribir(true);
export const olvidarSinNube = () => escribir(false);

function sinNubeElegido() {
  try {
    return localStorage.getItem(CLAVE) === '1';
  } catch {
    return false;
  }
}

/** Fase con la que abre la web: con sesión sincroniza; si elegiste seguir sin nube, entra directa; si no, pide entrar */
export const faseInicial = (sesion) => (sesion ? 'sincronizando' : sinNubeElegido() ? 'local' : 'entrar');
