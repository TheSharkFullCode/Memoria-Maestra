import { useState } from 'react';
import { useHorarioHoy } from '../../hooks/useHorarioHoy.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import AgendaHoy from './AgendaHoy.jsx';
import EditorHorario from './EditorHorario.jsx';
import styles from './HorarioHoy.module.css';

/** Tu horario de hoy: progreso arriba y la agenda, desde la que empiezas un tomate; con «Editar» lo cambias */
export default function HorarioHoy() {
  const [editando, setEditando] = useState(false);
  const { bloques, hechos, total } = useHorarioHoy();
  const tomates = bloques.filter((b) => b.tipo === 'tomate');
  const { estado } = usePomodoro();

  return (
    <div className={styles.horario}>
      <div className={styles.cabeza}>
        <div className={styles.progreso} role="img" aria-label={`${hechos} de ${total} tomates del horario hechos`}>
          <span className={styles.segmentos}>
            {tomates.map((b) => <span key={b.inicio} data-color={b.materia?.color ?? 'violeta'} data-hecho={b.hecho || undefined} />)}
          </span>
          <span><strong>{hechos} de {total}</strong> tomates del horario</span>
        </div>
        {editando ? null : (
          <button type="button" className={styles.editar} onClick={() => setEditando(true)} disabled={estado.fase === 'foco'}>
            ✏️ Editar
          </button>
        )}
      </div>
      {editando ? <EditorHorario alTerminar={() => setEditando(false)} /> : <AgendaHoy />}
    </div>
  );
}
