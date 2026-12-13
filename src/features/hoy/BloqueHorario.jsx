import { formatearMinutos } from '../../utils/tiempo.js';
import RelojBloque from './RelojBloque.jsx';
import styles from './BloqueHorario.module.css';

const CHIP = { hecho: '✓ Hecho', ahora: 'Ahora', pasado: 'Se pasó', luego: '' };

/** La segunda línea, en pequeño: la asignatura y los minutos que lleva (25 si está hecho, los de a medias si los hay) */
const asignatura = (b) => b.materia?.corto ?? 'Otra cosa';
const detalle = (b) => `${asignatura(b)} · ${b.hecho ? `✓ ${formatearMinutos(b.minutos)}` : b.minutos >= 1 ? `${formatearMinutos(b.minutos)} a medias` : '25 min'}`;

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
          {enCurso ? enCurso.nombre : b.modo.nombre}
          <small>{enCurso ? `${asignatura(b)} · en marcha` : detalle(b)}</small>
        </span>
        {enCurso ? <RelojBloque /> : CHIP[b.estado] ? <span className={styles.chip}>{CHIP[b.estado]}</span> : null}
        {alEmpezar ? (
          <button type="button" className={styles.empezar} onClick={alEmpezar} aria-label={`Empezar ahora ${b.modo.nombre} de ${asignatura(b)}`}>
            ▶
          </button>
        ) : null}
        {alContar ? <button type="button" className={styles.contar} onClick={alContar}>Contar aquí</button> : null}
      </div>
    </li>
  );
}
