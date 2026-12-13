/* Decir a qué asignatura cuenta el tomate que ya está en marcha. Función pura. */

/** Con un tomate en marcha, lo apunta a «asignatura» (cuenta para ese bloque del horario al terminar); si no, no cambia nada */
export function contarEn(e, asignatura) {
  if (e.fase !== 'foco' || !e.tomate) return e;
  return { ...e, asignatura, tomate: { ...e.tomate, asignatura } };
}
