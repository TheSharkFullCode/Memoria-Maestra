import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { inicioDia } from '../../utils/fechas.js';
import { minutosConexion } from '../../utils/estadisticas.js';
import { formatearMinutos, formatearReloj } from '../../utils/tiempo.js';
import Pieza from '../ui/Pieza.jsx';
import styles from './CronoConexion.module.css';

/** El cronómetro pequeño: solo mide el tiempo que estás conectado (sentado a estudiar) */
export default function CronoConexion() {
  const { activa, sesiones, iniciarConexion, pararConexion } = useRegistro();
  const ahora = useAhora(1000);
  const hoy = minutosConexion(sesiones, inicioDia(ahora), ahora + 1, ahora);
  const accion = activa ? 'Parar' : 'Empezar';

  return (
    <button
      type="button"
      className={`${styles.crono} ${activa ? styles.activo : ''}`}
      onClick={activa ? pararConexion : iniciarConexion}
      title={`Conectado hoy: ${formatearMinutos(hoy)}`}
      aria-label={`${accion} el cronómetro de conexión. Conectado hoy: ${formatearMinutos(hoy)}`}
    >
      <Pieza nombre="cronometro" tam="sm" decorativa />
      <span className={styles.tiempo}>{activa ? formatearReloj(ahora - activa) : 'Conexión'}</span>
    </button>
  );
}
