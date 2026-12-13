import { useEstadosDia } from '../../hooks/useContenido.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './MedidorDias.module.css';

/** Los 7 días como un medidor: la barra es el foco de ese día y las dos líneas marcan 1 tomate (mínimo) y 2 (reto) */
export default function MedidorDias({ panel }) {
  const estados = useEstadosDia();
  return (
    <div className={styles.medidor} style={{ '--linea-minimo': `${panel.lineas.minimo}%`, '--linea-reto': `${panel.lineas.reto}%` }}>
      <ol className={styles.dias}>
        {panel.dias.map((d, i) => (
          <li key={+d.dia} className={styles.dia} data-estado={d.estado} data-hoy={d.esHoy || undefined}>
            <span className="sr-only">{NOMBRES_DIAS[i]}: {formatearMinutos(Math.floor(d.minutos))}, {estados[d.estado].toLowerCase()}</span>
            <span className={styles.cifra} aria-hidden="true">{d.minutos >= 1 ? formatearMinutos(Math.floor(d.minutos)) : '—'}</span>
            <span className={styles.pista} aria-hidden="true">
              <span className={styles.barra} style={{ blockSize: `${Math.min(100, (d.minutos / panel.escala) * 100)}%` }} />
            </span>
            <span className={styles.nombre} aria-hidden="true">{d.esHoy ? 'Hoy' : NOMBRES_DIAS[i]}</span>
          </li>
        ))}
      </ol>
      <p className={styles.leyenda} aria-hidden="true">
        <span className={styles.leyendaMinimo}>{panel.porDia.minimo} tomate al día · mínimo</span>
        <span className={styles.leyendaReto}>{panel.porDia.reto} tomates al día · reto</span>
      </p>
    </div>
  );
}
