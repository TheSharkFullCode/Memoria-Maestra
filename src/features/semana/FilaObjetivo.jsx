import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { MIN_POR_TOMATE } from '../../data/config.js';
import { formatearDecimal, formatearMinutos } from '../../utils/tiempo.js';
import styles from './FilaObjetivo.module.css';

/** Un modo con su objetivo semanal: progreso, cumplido o no, y botones para ajustarlo */
export default function FilaObjetivo({ progreso, alCambiar }) {
  const { modo, hechos, objetivo, porcentaje, cumplido } = progreso;
  const horas = formatearMinutos(objetivo * MIN_POR_TOMATE);

  return (
    <li className={`${styles.fila} ${cumplido ? styles.cumplida : ''}`} data-color={modo.color}>
      <Pieza nombre={modo.pieza} tam="sm" estilo="burbuja" color={modo.color} decorativa />
      <div className={styles.datos}>
        <div className={styles.cabeza}>
          <strong>{modo.nombre}</strong>
          <span className={cumplido ? styles.ok : styles.pendiente}>
            {cumplido ? '🏆 ¡Copa ganada!' : `⏳ Te faltan ${formatearDecimal(objetivo - hechos)} tomates`}
          </span>
        </div>
        <BarraProgreso valor={porcentaje} cumplida={cumplido} etiqueta={`${modo.nombre}: ${Math.round(porcentaje)} %`} />
        <span className="nota">
          {formatearDecimal(hechos)} de {objetivo} tomates · objetivo {horas} a la semana
        </span>
      </div>
      <div className={styles.ajuste}>
        <button type="button" onClick={() => alCambiar(modo.id, objetivo - 1)} aria-label={`Bajar objetivo de ${modo.nombre}`}>
          −
        </button>
        <button type="button" onClick={() => alCambiar(modo.id, objetivo + 1)} aria-label={`Subir objetivo de ${modo.nombre}`}>
          +
        </button>
      </div>
    </li>
  );
}
