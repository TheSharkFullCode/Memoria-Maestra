import { usePomodoro } from '../../hooks/usePomodoro.js';
import styles from './CampoMateria.module.css';

/** Materia opcional del tomate (JavaScript, React, DAW…). Se guarda con el tomate */
export default function CampoMateria() {
  const { estado, elegirMateria } = usePomodoro();
  const bloqueado = estado.fase === 'foco';

  return (
    <label className={styles.campo}>
      <span className="nota">Tarea concreta (opcional)</span>
      <input
        type="text"
        value={estado.materia}
        onChange={(e) => elegirMateria(e.target.value)}
        placeholder="Ej.: módulo 2, tema 3 · paso 4.2 de Cascada"
        maxLength={60}
        disabled={bloqueado}
        list="materias"
      />
      <datalist id="materias">
        <option value="JavaScript" />
        <option value="React" />
        <option value="Inglés para la entrevista" />
        <option value="DAW" />
        <option value="Cascada (CSS)" />
      </datalist>
    </label>
  );
}
