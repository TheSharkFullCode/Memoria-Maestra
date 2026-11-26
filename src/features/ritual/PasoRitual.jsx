import Pieza from '../../components/ui/Pieza.jsx';
import styles from './PasoRitual.module.css';

/** Un paso del ritual: número, icono, título, duración y qué hacer */
export default function PasoRitual({ numero, paso }) {
  return (
    <li className={styles.paso}>
      <span className={styles.numero}>{numero}</span>
      <Pieza nombre={paso.pieza} tam="sm" decorativa />
      <div className={styles.texto}>
        <strong>
          {paso.titulo} <span className={styles.tiempo}>{paso.tiempo}</span>
        </strong>
        <span className="nota">{paso.texto}</span>
      </div>
    </li>
  );
}
