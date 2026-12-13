import { formatearMinutos } from '../../utils/tiempo.js';
import RelojBloque from './RelojBloque.jsx';
import styles from './BloqueHorario.module.css';

const CHIP = { hecho: '✓ Hecho', ahora: 'Ahora', pasado: 'Se pasó', luego: '' };

/** Lo que dice la segunda línea: el modo y los minutos que lleva (25 si está hecho, los de a medias si los hay) */
const detalle = (b) => `${b.modo.nombre} · ${b.hecho ? `✓ ${formatearMinutos(b.minutos)}` : b.minutos >= 1 ? `${formatearMinutos(b.minutos)} a medias` : '25 min'}`;

/**
 * Un tomate del horario, del color de su modo (el mismo que el tomate grande). En marcha: el reloj y la barra del tomate
 * principal y su color. Pendiente: ▶ para empezarlo o «Contar aquí» si el que corre es de este bloque.
 */
export default function BloqueHorario({ bloque: b, alEmpezar, alContar, enCurso = null }) {
  const color = enCurso ? enCurso.color : b.modo.color;

  return (
    <li className={styles.bloque} data-estado={enCurso ? 'ahora' : b.estado} data-color={color}>
      <span className={styles.hora}>
        {b.inicio}
        <small>{b.fin}</small>
      </span>
      <span className={styles.punto} aria-hidden="true" />
      <div className={styles.contenido}>
        <span className={styles.nombre}>
          {b.materia?.corto ?? 'Otra cosa'}
          <small>{enCurso ? `${enCurso.nombre} · en marcha` : detalle(b)}</small>
        </span>
        {enCurso ? <RelojBloque /> : CHIP[b.estado] ? <span className={styles.chip}>{CHIP[b.estado]}</span> : null}
        {alEmpezar ? (
          <button type="button" className={styles.empezar} onClick={alEmpezar} aria-label={`Empezar ahora ${b.materia?.corto ?? 'este tomate'} en ${b.modo.nombre}`}>
            ▶
          </button>
        ) : null}
        {alContar ? <button type="button" className={styles.contar} onClick={alContar}>Contar aquí</button> : null}
      </div>
    </li>
  );
}
