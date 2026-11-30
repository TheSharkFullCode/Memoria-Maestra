import Ventana from '../../components/ui/Ventana.jsx';
import { useRegistro } from '../../hooks/useRegistro.js';
import { yaGuardada } from '../../utils/mis-frases.js';
import FraseDelDia from '../hoy/FraseDelDia.jsx';
import MisFrases from './MisFrases.jsx';
import TuPorque from './TuPorque.jsx';
import styles from './RitualPage.module.css';

/** Columna derecha del ritual: tu porqué de hoy, tu colección de frases y la de Brian Tracy */
export default function ColumnaFrases({ porque, alEscribir }) {
  const { misFrases, guardarFrase, borrarFrase } = useRegistro();
  return (
    <div className={styles.columna}>
      <Ventana titulo="Tu porqué de hoy" color="violeta">
        <TuPorque porque={porque} alEscribir={alEscribir} guardada={yaGuardada(misFrases, porque)} alGuardar={guardarFrase} />
      </Ventana>
      <Ventana titulo="Mis frases" color="rosa">
        <MisFrases frases={misFrases} alGuardar={guardarFrase} alBorrar={borrarFrase} />
      </Ventana>
      <Ventana titulo="Frase de Brian Tracy" color="naranja">
        <FraseDelDia />
      </Ventana>
    </div>
  );
}
