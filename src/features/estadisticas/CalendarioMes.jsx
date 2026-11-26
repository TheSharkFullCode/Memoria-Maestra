import { indiceDia, NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './CalendarioMes.module.css';

/** Calendario del mes: cada día muestra sus tomates completos y sus minutos de foco */
export default function CalendarioMes({ porDia, completosDia }) {
  const maximo = Math.max(1, ...porDia.map((d) => d.total));
  const hueco = indiceDia(porDia[0].dia);

  return (
    <div className={styles.calendario}>
      {NOMBRES_DIAS.map((n) => (
        <span key={n} className={styles.cabecera}>{n}</span>
      ))}
      {porDia.map(({ dia, total }, i) => (
        <div
          key={dia.toISOString()}
          className={styles.dia}
          style={{ '--intensidad': total / maximo, gridColumnStart: i === 0 ? hueco + 1 : undefined }}
          title={formatearMinutos(total)}
        >
          <span className={styles.numero}>{dia.getDate()}</span>
          {total > 0 && <span className={styles.tomates}>🍅 {completosDia(dia)}</span>}
          {total > 0 && <span className={styles.minutos}>{formatearMinutos(total)}</span>}
        </div>
      ))}
    </div>
  );
}
