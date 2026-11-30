import { useModos } from '../../hooks/useContenido.js';
import { resumenDia } from '../../utils/historial.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import RepartoModos from './RepartoModos.jsx';
import styles from './ResumenDia.module.css';

/** Las cifras de un día en una línea y su reparto por modos */
export default function ResumenDia({ tomates, grande = false }) {
  const r = resumenDia(tomates, useModos());
  return (
    <div className={styles.resumen}>
      <p className={styles.cifras}>
        <strong className={grande ? styles.grande : ''}>{formatearMinutos(r.minutos)}</strong>
        <span>🍅 {r.completos} {r.completos === 1 ? 'completo' : 'completos'}</span>
        {r.parados > 0 && <span>⏸ {r.parados} a medias</span>}
        {r.notas.length > 0 && <span>📝 {r.notas.length} {r.notas.length === 1 ? 'recuerdo' : 'recuerdos'}</span>}
      </p>
      <RepartoModos reparto={r.reparto} />
    </div>
  );
}
