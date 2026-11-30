import Pieza from '../../components/ui/Pieza.jsx';
import styles from './AvisoSemanaVacia.module.css';

/** El lunes la semana empieza de cero: aviso y atajo a la semana pasada */
export default function AvisoSemanaVacia({ alVerAnterior }) {
  return (
    <div className={styles.aviso} role="note">
      <Pieza nombre="calendario" tam="md" decorativa />
      <div>
        <strong>Esta semana aún no tiene tomates.</strong>
        <p>Las semanas van de lunes a domingo y esta acaba de empezar. Lo que hiciste está en la semana pasada.</p>
      </div>
      <button type="button" className="boton boton--primario boton--peque" onClick={alVerAnterior}>
        ← Ver la semana pasada
      </button>
    </div>
  );
}
