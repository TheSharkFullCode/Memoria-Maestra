import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './MedidorDias.module.css';

const ESTADOS = { reto: 'reto cumplido', minimo: 'mínimo cumplido', algo: 'algo de foco', vacio: 'sin foco', hoy: 'hoy, aún sin foco', futuro: 'aún no ha llegado' };

/** Los 7 días como un medidor: la barra es el foco de ese día y las dos líneas marcan 1 tomate (mínimo) y 2 (reto) */
export default function MedidorDias({ panel }) {
  return (
    <div className={styles.medidor} style={{ '--linea-minimo': `${panel.lineas.minimo}%`, '--linea-reto': `${panel.lineas.reto}%` }}>
      <ol className={styles.dias}>
        {panel.dias.map((d, i) => (
          <li key={+d.dia} className={styles.dia} data-estado={d.estado} data-hoy={d.esHoy || undefined} aria-label={`${NOMBRES_DIAS[i]}: ${formatearMinutos(d.minutos)}, ${ESTADOS[d.estado]}`}>
            <span className={styles.cifra} aria-hidden="true">{d.minutos >= 1 ? formatearMinutos(d.minutos) : '—'}</span>
            <span className={styles.pista} aria-hidden="true">
              <span className={styles.barra} style={{ blockSize: `${Math.min(100, (d.minutos / panel.escala) * 100)}%` }} />
            </span>
            <span className={styles.nombre} aria-hidden="true">{d.esHoy ? 'Hoy' : NOMBRES_DIAS[i]}</span>
          </li>
        ))}
      </ol>
      <p className={styles.leyenda} aria-hidden="true">
        <span className={styles.leyendaMinimo}>1 tomate · mínimo</span>
        <span className={styles.leyendaReto}>2 tomates · reto</span>
      </p>
    </div>
  );
}
