import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { formatearDecimal } from '../../utils/tiempo.js';
import styles from './FilaObjetivo.module.css';

/** Un modo con su reto semanal por rondas: la barra es la ronda actual; al cumplirla, empieza otra */
export default function FilaObjetivo({ progreso, alCambiar }) {
  const { modo, hechos, objetivo, rondas, enRonda, porcentaje } = progreso;
  const faltan = formatearDecimal(objetivo - enRonda);

  return (
    <li className={`${styles.fila} ${rondas > 0 ? styles.cumplida : ''}`} data-color={modo.color}>
      <Pieza nombre={modo.pieza} tam="sm" estilo="burbuja" color={modo.color} decorativa />
      <div className={styles.datos}>
        <p className={styles.cabeza}>
          <strong>{modo.nombre}</strong>
          {rondas > 0 ? <span className={styles.ok}>🏆 Reto cumplido{rondas > 1 ? ` ×${rondas}` : ''}</span> : <span className={styles.pendiente}>⏳ Te faltan {faltan} tomates</span>}
        </p>
        <BarraProgreso valor={porcentaje} etiqueta={`${modo.nombre}: ronda ${rondas + 1}, ${Math.round(porcentaje)} %`} />
        <span className="nota">
          {formatearDecimal(hechos)} tomates esta semana · {rondas > 0 ? `ronda ${rondas + 1}: faltan ${faltan} de ${objetivo}` : `reto de ${objetivo}`}
        </span>
      </div>
      <div className={styles.ajuste}>
        <button type="button" onClick={() => alCambiar(modo.id, objetivo - 1)} aria-label={`Bajar el reto de ${modo.nombre}`}>
          −
        </button>
        <button type="button" onClick={() => alCambiar(modo.id, objetivo + 1)} aria-label={`Subir el reto de ${modo.nombre}`}>
          +
        </button>
      </div>
    </li>
  );
}
