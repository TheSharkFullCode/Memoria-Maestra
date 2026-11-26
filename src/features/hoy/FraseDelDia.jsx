import { useFrase } from '../../hooks/useFrase.js';
import Cita from '../../components/ui/Cita.jsx';
import styles from './FraseDelDia.module.css';

/** La frase de Brian Tracy del día, con un botón para leer otra */
export default function FraseDelDia() {
  const { frase, otra } = useFrase();
  return (
    <div className={styles.frase}>
      <Cita frase={frase} />
      <button type="button" className="boton boton--secundario boton--peque" onClick={otra}>
        Otra frase ↻
      </button>
    </div>
  );
}
