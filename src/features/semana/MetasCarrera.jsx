import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { META } from '../../data/juego.js';
import { formatearDecimal, formatearMinutos } from '../../utils/tiempo.js';
import styles from './MetasCarrera.module.css';

/** Las cifras que de verdad miden tu esfuerzo: horas acumuladas, días estudiados y tomates completos */
export default function MetasCarrera({ total, semana }) {
  const horas = total.minutos / 60;
  return (
    <div className={styles.metas}>
      <div className={`${styles.caja} ${styles.horas}`} data-color="naranja">
        <Pieza nombre="cronometro" tam="sm" decorativa />
        <strong className={styles.valor}>{formatearMinutos(total.minutos)}</strong>
        <span className="nota">
          de estudio de {META.horas} h · {formatearDecimal((horas / META.horas) * 100)} %
        </span>
        <BarraProgreso valor={(horas / META.horas) * 100} color="naranja" etiqueta={`Camino a ${META.horas} horas`} />
        <span className={styles.semana}>Esta semana: {formatearMinutos(semana.minutos)}</span>
      </div>
      <div className={styles.caja} data-color="coral">
        <Pieza nombre="calendario" tam="sm" decorativa />
        <strong className={styles.valor}>{total.dias}</strong>
        <span className="nota">{total.dias === 1 ? 'día estudiado' : 'días estudiados'}</span>
        <span className={styles.semana}>Esta semana: {semana.dias}</span>
      </div>
      <div className={styles.caja} data-color="menta">
        <Pieza nombre="tomate-pomodoro" tam="sm" decorativa />
        <strong className={styles.valor}>{total.completos}</strong>
        <span className="nota">tomates completos</span>
        <span className={styles.semana}>Esta semana: {semana.completos}</span>
      </div>
    </div>
  );
}
