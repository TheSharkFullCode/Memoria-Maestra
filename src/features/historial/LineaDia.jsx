import { buscarAsignatura } from '../../hooks/useContenido.js';
import { LINEA, lineaDia } from '../../utils/linea-dia.js';
import styles from './LineaDia.module.css';

const MARCAS = [LINEA.desde, 12, 18, LINEA.hasta];

/** La línea del día de 6:00 a 24:00 con cada tomate en su hora, del color de su asignatura */
export default function LineaDia({ tomates, dia }) {
  const segmentos = lineaDia(tomates, dia);
  const alcance = LINEA.hasta - LINEA.desde;

  return (
    <div className={styles.linea}>
      <div className={styles.pista} role="img" aria-label={`${segmentos.length} sesiones repartidas entre las ${LINEA.desde}:00 y las ${LINEA.hasta}:00`}>
        {segmentos.map((s) => (
          <span key={s.id} className={styles.tramo} data-color={buscarAsignatura(s.asignatura)?.color ?? 'violeta'} style={{ insetInlineStart: `${s.desde}%`, inlineSize: `${s.ancho}%` }} />
        ))}
      </div>
      <p className={styles.horas} aria-hidden="true">
        {MARCAS.map((h) => (
          <span key={h} style={{ insetInlineStart: `${((h - LINEA.desde) / alcance) * 100}%` }}>{h}:00</span>
        ))}
      </p>
    </div>
  );
}
