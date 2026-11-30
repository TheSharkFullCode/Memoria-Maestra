/* Logros que merecen celebración. Cada uno tiene una clave única para celebrarlo solo una vez. */
import { PUNTOS } from '../data/juego.js';
import { claveDia } from './fechas.js';

export function crearLogros({ cumplidos, veredicto, nivel, lunes, hoy, ritualHoy = false }) {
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
    logros.push({
      clave: `ritual:${claveDia(hoy)}`,
      pieza: 'sol-amanecer',
      titulo: '¡Ritual completo!',
      texto: 'Has hecho los 8 pasos de hoy. Así se construye un programador.',
      puntos: PUNTOS.ritual,
    });
  }
  if (nivel.numero > 1) {
    logros.push({
      clave: `nivel:${semana}:${nivel.numero}`,
      pieza: nivel.pieza,
      titulo: `¡Subes a ${nivel.nombre}!`,
      texto: `Nivel ${nivel.numero} esta semana. Cada minuto que mides te sube.`,
    });
  }
  return logros;
}
