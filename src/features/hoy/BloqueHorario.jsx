import styles from './BloqueHorario.module.css';

const CHIP = { hecho: '✓ Hecho', ahora: 'Ahora', pasado: 'Se pasó', luego: '' };
const ICONO = { clase: '🎓', descanso: '☕' };

/** Una línea de la agenda: la hora, un punto en la línea del día y el bloque (tarjeta si es un tomate, texto si no) */
export default function BloqueHorario({ bloque: b }) {
  const tomate = b.tipo === 'tomate';
  const chip = tomate ? CHIP[b.estado] : b.ahora ? CHIP.ahora : '';

  return (
    <li className={styles.bloque} data-tipo={b.tipo} data-estado={b.estado} data-color={b.materia?.color}>
      <span className={styles.hora}>
        {b.inicio}
        <small>{b.fin}</small>
      </span>
      <span className={styles.punto} aria-hidden="true" />
      <div className={styles.contenido}>
        {tomate ? (
          <span className={styles.nombre}>
            {b.materia.corto}
            <small>Tomate de 25 min</small>
          </span>
        ) : (
          <span className={styles.texto}><span aria-hidden="true">{ICONO[b.tipo]}</span> {b.texto}</span>
        )}
        {chip ? <span className={styles.chip}>{chip}</span> : null}
      </div>
    </li>
  );
}
