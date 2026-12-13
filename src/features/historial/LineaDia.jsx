import { buscarAsignatura } from '../../hooks/useContenido.js';
import { LINEA, lineaDia } from '../../utils/linea-dia.js';
import styles from './LineaDia.module.css';

/** La línea del día de 6:00 a 24:00 con cada tramo en su hora, del color de su asignatura (marcas a las 12 y a las 18) */
export default function LineaDia({ tomates, dia }) {
  const segmentos = lineaDia(tomates, dia);

  return (
    <span className={styles.pista} role="img" aria-label={`${segmentos.length} tramos de estudio entre las ${LINEA.desde}:00 y las ${LINEA.hasta}:00`}>
      {segmentos.map((s) => (
        <span key={s.id} className={styles.tramo} data-color={buscarAsignatura(s.asignatura)?.color ?? 'violeta'} style={{ insetInlineStart: `${s.desde}%`, inlineSize: `${s.ancho}%` }} />
      ))}
    </span>
  );
}
