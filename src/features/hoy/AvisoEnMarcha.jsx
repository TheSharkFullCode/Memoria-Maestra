import { buscarAsignatura, buscarModo } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import styles from './HorarioHoy.module.css';

/**
 * Con un tomate en marcha: qué estás haciendo (el modo) y a qué asignatura del horario cuenta.
 * Si la asignatura no es la buena, «No es de …» la quita; «Contar aquí» en un bloque la pone.
 */
export default function AvisoEnMarcha({ bloque }) {
  const { estado, contarEn } = usePomodoro();
  const modo = buscarModo(estado.modo);
  const asignatura = buscarAsignatura(estado.asignatura);

  return (
    <div className={styles.enMarcha} role="status" data-color={modo.color}>
      <p>
        🍅 En marcha: <strong>{modo.nombre}</strong>
        {asignatura ? ` · cuenta para ${asignatura.corto}${bloque ? ` (bloque de las ${bloque.inicio})` : ' (no está en el horario de hoy)'}` : ' · no cuenta para ningún bloque del horario'}
      </p>
      {asignatura ? (
        <button type="button" onClick={() => contarEn('')}>No es de {asignatura.corto}</button>
      ) : (
        <span>Si es de una asignatura, pulsa «Contar aquí» en su bloque.</span>
      )}
    </div>
  );
}
