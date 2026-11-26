import { usePomodoro } from '../../hooks/usePomodoro.js';
import styles from './Controles.module.css';

/** Los botones del Pomodoro: cambian según la fase */
export default function Controles() {
  const { estado, empezar, pausar, reanudar, parar, saltarDescanso } = usePomodoro();
  const { fase, pausado } = estado;

  return (
    <div className={styles.controles}>
      {fase === 'parado' && (
        <button type="button" className="boton boton--tomate" onClick={empezar}>
          ▶ Empezar tomate
        </button>
      )}
      {fase !== 'parado' && (
        <button type="button" className="boton boton--primario" onClick={pausado ? reanudar : pausar}>
          {pausado ? '▶ Seguir' : '❚❚ Pausa'}
        </button>
      )}
      {fase === 'foco' && (
        <button type="button" className="boton boton--secundario" onClick={parar}>
          ■ Parar
        </button>
      )}
      {fase === 'descanso' && (
        <button type="button" className="boton boton--secundario" onClick={saltarDescanso}>
          ⏭ Saltar descanso
        </button>
      )}
    </div>
  );
}
