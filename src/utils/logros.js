/* Logros que merecen celebración. Cada uno tiene una clave única para celebrarlo solo una vez. */
import { HITO_HORAS, PUNTOS } from '../data/juego.js';
import { claveDia } from './fechas.js';

export function crearLogros({ cumplidos, veredicto, nivel, lunes, hoy, ritualHoy = false, total }) {
  const semana = claveDia(lunes);
  const logros = cumplidos.map((p) => ({
    clave: `obj:${semana}:${p.modo.id}`,
    pieza: 'trofeo',
    titulo: `¡Copa de ${p.modo.nombre}!`,
    texto: `Has cumplido tus ${p.objetivo} tomates de la semana. Esta copa ya es tuya.`,
    puntos: PUNTOS.objetivo,
  }));
  if (veredicto === 'ganado') {
    logros.push({ clave: `dia:${claveDia(hoy)}`, pieza: 'fuego', titulo: '¡Día ganado!', texto: 'Has cumplido la meta de foco de hoy. Tu racha arde.' });
  }
  if (ritualHoy) {
    const texto = 'Has hecho los 8 pasos de hoy. Así se construye un programador.';
    logros.push({ clave: `ritual:${claveDia(hoy)}`, pieza: 'sol-amanecer', titulo: '¡Ritual completo!', texto, puntos: PUNTOS.ritual });
  }
  const horas = Math.floor((total?.minutos ?? 0) / 60 / HITO_HORAS) * HITO_HORAS;
  if (horas > 0) {
    const texto = `Llevas ${horas} horas de estudio acumuladas. Cada hora te acerca a las 500.`;
    logros.push({ clave: `horas:${horas}`, pieza: 'cronometro', titulo: `¡${horas} horas de esfuerzo!`, texto });
  }
  if (nivel.numero > 1) {
    const texto = `Nivel ${nivel.numero}. Tus puntos se acumulan para siempre: nadie te los quita.`;
    logros.push({ clave: `nivel:${nivel.numero}`, pieza: nivel.pieza, titulo: `¡Subes a ${nivel.nombre}!`, texto });
  }
  return logros;
}
