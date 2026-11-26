import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './MapaHoras.module.css';

const HORAS = Array.from({ length: 24 }, (_, h) => h);

/** Mapa de calor: a qué horas de qué días te concentras más (cuanto más oscuro, más minutos) */
export default function MapaHoras({ mapa }) {
  const maximo = Math.max(1, ...mapa.flat());
  return (
    <div className={styles.envoltorio}>
      <div className={styles.mapa} role="table" aria-label="Minutos de foco por día y hora">
        <span />
        {HORAS.map((h) => (
          <span key={h} className={styles.hora}>{h % 3 === 0 ? h : ''}</span>
        ))}
        {mapa.map((fila, d) => (
          <div key={NOMBRES_DIAS[d]} role="row" className={styles.fila}>
            <span className={styles.dia} role="rowheader">{NOMBRES_DIAS[d]}</span>
            {fila.map((minutos, h) => (
              <span
                key={h}
                role="cell"
                className={styles.celda}
                style={{ '--intensidad': minutos / maximo }}
                title={`${NOMBRES_DIAS[d]} ${h}:00 · ${formatearMinutos(minutos)}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
