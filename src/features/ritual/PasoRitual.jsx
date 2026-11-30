import { Link } from 'react-router-dom';
import Pieza from '../../components/ui/Pieza.jsx';
import styles from './PasoRitual.module.css';

const AUTO = {
  tomate: '⏱ Se marca solo al terminar un tomate completo',
  porque: '✍ Se marca solo al escribir tu porqué',
};

/** Un paso del ritual que se marca al hacerlo: número o ✓, qué hacer, qué ganas y dónde se hace */
export default function PasoRitual({ numero, paso, alMarcar }) {
  return (
    <li className={`${styles.paso} ${paso.hecho ? styles.hecho : ''}`} data-color={paso.color}>
      <button
        type="button"
        className={styles.check}
        onClick={() => alMarcar(paso.id)}
        disabled={Boolean(paso.auto)}
        aria-pressed={paso.hecho}
        aria-label={`${paso.titulo}: ${paso.hecho ? 'hecho' : 'pendiente'}`}
      >
        {paso.hecho ? '✓' : numero}
      </button>
      <span className={styles.icono}>
        <Pieza nombre={paso.pieza} tam="sm" decorativa />
      </span>
      <div className={styles.texto}>
        <strong>
          {paso.titulo} <span className={styles.tiempo}>{paso.tiempo}</span>
        </strong>
        <span className="nota">{paso.texto}</span>
        <span className={styles.gana}>💡 {paso.porque}</span>
        {paso.auto && <span className={styles.auto}>{paso.hecho ? '✓ Hecho con tus datos de hoy' : AUTO[paso.auto]}</span>}
      </div>
      {paso.enlace && !paso.hecho && (
        <Link to={paso.enlace} className={styles.ir} aria-label={`Ir a ${paso.titulo}`}>
          Ir →
        </Link>
      )}
    </li>
  );
}
