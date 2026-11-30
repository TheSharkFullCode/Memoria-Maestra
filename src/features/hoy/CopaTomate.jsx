import Pieza from '../../components/ui/Pieza.jsx';
import { useModos } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { reparto } from '../../utils/historial.js';
import RepartoModos from '../historial/RepartoModos.jsx';
import styles from './CierreTomate.module.css';

/** La copa del tomate cumplido y a qué modo fue cada minuto */
export default function CopaTomate({ tomateId }) {
  const { tomates } = useRegistro();
  const tomate = tomates.find((t) => t.id === tomateId);
  const modos = useModos();
  return (
    <>
      <div className={styles.cabeza}>
        <span className={styles.copa}>
          <Pieza nombre="trofeo" tam="md" decorativa />
        </span>
        <div>
          <p className={styles.titulo}>¡Reto cumplido! 🍅</p>
          <p className="nota">25 minutos de foco guardados en tu carrera.</p>
        </div>
      </div>
      {tomate && <RepartoModos reparto={reparto([tomate], modos)} conBarra={false} />}
    </>
  );
}
