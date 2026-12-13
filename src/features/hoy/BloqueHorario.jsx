import styles from './BloqueHorario.module.css';

const CHIP = { hecho: '✓ Hecho', ahora: 'Ahora', pasado: 'Se pasó', luego: '' };
const ICONO = { clase: '🎓', descanso: '☕' };

/** Una línea de la agenda: la hora, un punto en la línea del día y el bloque; un tomate pendiente se empieza con ▶ */
export default function BloqueHorario({ bloque: b, alEmpezar, alContar, enCurso = false }) {
  const tomate = b.tipo === 'tomate';
  const chip = enCurso ? '🍅 En marcha' : tomate ? CHIP[b.estado] : b.ahora ? CHIP.ahora : '';

  return (
    <li className={styles.bloque} data-tipo={b.tipo} data-estado={enCurso ? 'ahora' : b.estado} data-color={b.materia?.color ?? (b.tipo === 'tomate' ? 'violeta' : undefined)}>
      <span className={styles.hora}>
        {b.inicio}
        <small>{b.fin}</small>
      </span>
      <span className={styles.punto} aria-hidden="true" />
      <div className={styles.contenido}>
        {tomate ? (
          <span className={styles.nombre}>
            {b.materia?.corto ?? 'Tomate'}
            <small>Tomate de 25 min</small>
          </span>
        ) : (
          <span className={styles.texto}><span aria-hidden="true">{ICONO[b.tipo]}</span> {b.texto}</span>
        )}
        {chip ? <span className={styles.chip}>{chip}</span> : null}
        {alEmpezar ? (
          <button type="button" className={styles.empezar} onClick={alEmpezar} aria-label={`Empezar ahora el tomate de ${b.materia?.corto ?? 'esta hora'}`}>
            ▶
          </button>
        ) : null}
        {alContar ? <button type="button" className={styles.contar} onClick={alContar}>Contar aquí</button> : null}
      </div>
    </li>
  );
}
