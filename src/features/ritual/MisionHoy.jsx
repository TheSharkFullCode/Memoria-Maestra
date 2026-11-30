import Pieza from '../../components/ui/Pieza.jsx';
import { PUNTOS } from '../../data/juego.js';
import { textoPuntos } from '../../utils/juego.js';
import AnilloRitual from './AnilloRitual.jsx';
import SemanaRitual from './SemanaRitual.jsx';
import SiguientePaso from './SiguientePaso.jsx';
import styles from './MisionHoy.module.css';

/** Tu misión de hoy: cuántos pasos llevas, qué toca ahora, tu racha y tus días de ritual */
export default function MisionHoy({ ritual, racha, veredicto }) {
  const { cuantos, total, completo, siguiente } = ritual;
  const faltan = total - cuantos;
  const estado = completo
    ? { color: 'menta', titulo: '¡Ritual completo! 🏆', texto: `Has hecho los ${total} pasos. Hoy te llevas ${textoPuntos(PUNTOS.ritual)}.` }
    : cuantos === 0
      ? { color: 'coral', titulo: 'Tu ritual te espera', texto: 'Empieza por lo fácil: el primer paso dura 2 minutos.' }
      : { color: 'naranja', titulo: `¡Llevas ${cuantos} de ${total}!`, texto: `Te ${faltan === 1 ? 'falta 1 paso' : `faltan ${faltan} pasos`} para ganar ${textoPuntos(PUNTOS.ritual)}.` };

  return (
    <div className={styles.mision}>
      <div className={styles.cabeza} data-color={estado.color}>
        <AnilloRitual cuantos={cuantos} total={total} />
        <div className={styles.texto}>
          <strong className={styles.titulo}>{estado.titulo}</strong>
          <p>{estado.texto}</p>
          {siguiente && <SiguientePaso paso={siguiente} alMarcar={ritual.marcar} />}
        </div>
      </div>
      <p className={styles.racha}>
        <Pieza nombre="fuego" tam="sm" decorativa />
        <span>
          <strong>{racha}</strong> {racha === 1 ? 'día seguido' : 'días seguidos'} con foco.{' '}
          {veredicto === 'vacio' ? 'Hoy aún no has encendido el fuego: haz tu tomate para no romper la racha.' : 'Hoy ya ardes: ¡sigue así!'}
        </span>
      </p>
      <SemanaRitual semana={ritual.semana} indiceHoy={ritual.indiceHoy} />
    </div>
  );
}
