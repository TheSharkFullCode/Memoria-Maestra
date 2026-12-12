/* Llamadas a Supabase con fetch (Auth y la API REST), sin librerías: así no hay dependencias nuevas. */
import { NUBE } from '../data/nube.js';

export const cabeceras = (token) => ({
  apikey: NUBE.clave,
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

/** Pide algo a Supabase y devuelve el JSON; si falla, lanza un error con su código (estado) */
export async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${NUBE.url}${ruta}`, opciones);
  const texto = await respuesta.text();
  const datos = texto ? JSON.parse(texto) : null;
  if (!respuesta.ok) {
    const error = new Error(datos?.msg ?? datos?.error_description ?? datos?.message ?? `Error ${respuesta.status}`);
    error.estado = respuesta.status;
    throw error;
  }
  return datos;
}

const aSesion = (d) => ({
  token: d.access_token,
  refresco: d.refresh_token,
  caduca: Date.now() + d.expires_in * 1000,
  email: d.user?.email ?? '',
});

const token = (tipo, cuerpo) =>
  pedir(`/auth/v1/token?grant_type=${tipo}`, { method: 'POST', headers: cabeceras(), body: JSON.stringify(cuerpo) }).then(aSesion);

/** Login con email y contraseña (el usuario es el mismo que en Finanzas Pro) */
export const entrar = (email, password) => token('password', { email, password });

/** Pide un token nuevo con el de refresco (el token dura 1 hora) */
export const refrescar = (sesion) => token('refresh_token', { refresh_token: sesion.refresco });

export const cerrarSesion = (sesion) =>
  pedir('/auth/v1/logout', { method: 'POST', headers: cabeceras(sesion.token) }).catch(() => null);
