import { useModos } from '../../hooks/useContenido.js';
import { trozosDonut } from '../../utils/graficos.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './GraficoModos.module.css';

const RADIO = 70;
const VUELTA = 2 * Math.PI * RADIO;

/** Donut: a qué modo le dedicas más tiempo, con leyenda en horas y porcentaje */
export default function GraficoModos({ porModo, total }) {
  const modos = useModos();

  return (
    <div className={styles.modos}>
      <svg className={styles.donut} viewBox="0 0 180 180" role="img" aria-label="Reparto del tiempo por modo">
        <circle className={styles.pista} cx="90" cy="90" r={RADIO} />
        {trozosDonut(modos, porModo, total).map(({ modo, parte, inicio }) => (
          <circle key={modo.id} data-color={modo.color} className={styles.trozo} cx="90" cy="90" r={RADIO}
            strokeDasharray={`${parte * VUELTA} ${VUELTA}`} strokeDashoffset={-inicio * VUELTA} transform="rotate(-90 90 90)" />
        ))}
        <text className={styles.centro} x="90" y="96" textAnchor="middle">
          {formatearMinutos(total)}
        </text>
      </svg>
      <ul className={`lista-limpia ${styles.leyenda}`}>
        {modos.map((modo) => {
          const minutos = porModo[modo.id] ?? 0;
          const porcentaje = total > 0 ? Math.round((minutos / total) * 100) : 0;
          return (
            <li key={modo.id} data-color={modo.color}>
              <span className={styles.punto} />
              {modo.nombre}: <strong>{formatearMinutos(minutos)}</strong> · {porcentaje} %
            </li>
          );
        })}
      </ul>
    </div>
  );
}
