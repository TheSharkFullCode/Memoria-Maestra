/*
 * Conexión con Supabase (proyecto «finanzas-oscar-apps», compartido entre las apps de Oscar).
 * La clave publicable es pública por diseño: va dentro de la web igualmente. Lo que protege tus datos
 * es el login y las políticas RLS de la tabla mm_almacen (cada usuario solo ve y cambia lo suyo).
 */
export const NUBE = {
  url: 'https://xkyeptrcvmecvspjlamd.supabase.co',
  clave: 'sb_publishable_71vSjLENlLCzfy0YEdE7hw_uNDrRh0Y',
  tabla: 'mm_almacen',
  /** Claves locales que NO se suben (la sesión y la marca de la primera migración) */
  claveSesion: 'mm-nube:sesion',
  claveMigrada: 'mm-nube:migrada',
  /** Espera antes de subir los cambios (se juntan varios en un solo envío) */
  esperaSubida: 2000,
  reintento: 30_000,
};
