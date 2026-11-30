/* Descargar un archivo desde el navegador, sin servidor. */
export function descargarArchivo(texto, nombre) {
  const blob = new Blob([texto], { type: 'application/json' });
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(blob);
  enlace.download = nombre;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
}

/** "memoria-maestra-2026-11-29.json" (fecha local) */
export function nombreCopia(fecha, prefijo = 'memoria-maestra') {
  const d = new Date(fecha);
  const dia = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0'));
  return `${prefijo}-${dia.join('-')}.json`;
}
