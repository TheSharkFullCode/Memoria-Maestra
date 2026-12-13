import Pieza from '../../components/ui/Pieza.jsx';
import TomateMini from '../../components/ui/TomateMini.jsx';
import { useHorarioHoy } from '../../hooks/useHorarioHoy.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import styles from './HorarioHoy.module.css';

/** Tu horario de hoy, hora a hora: cada asignatura con su tomate (lleno = hecho) y lo que toca ahora */
export default function HorarioHoy() {
  const { bloques, siguiente, hechos, total } = useHorarioHoy();
  const { estado, elegirAsignatura } = usePomodoro();
  const listo = siguiente && estado.fase !== 'foco' && estado.asignatura !== siguiente.asignatura;

  return (
    <div className={styles.horario}>
      <p className={styles.marcador}>
        <TomateMini color="coral" hecho={total > 0 && hechos === total} /> {hechos} de {total} tomates del horario
      </p>
      <ol className="lista-limpia">
        {bloques.map((b) => (
          <li key={b.inicio} className={`${styles.bloque} ${b.ahora ? styles.ahora : ''} ${b.hecho ? styles.hecho : ''}`} data-color={b.materia?.color}>
            <span className={styles.hora}>{b.inicio}–{b.fin}</span>
            {b.tipo === 'tomate' ? <TomateMini color={b.materia.color} hecho={b.hecho} titulo={b.hecho ? 'Hecho' : 'Pendiente'} /> : <span className={styles.icono}><Pieza nombre={b.tipo === 'clase' ? 'birrete' : 'taza'} tam="sm" decorativa /></span>}
            <span className={styles.texto}>{b.tipo === 'tomate' ? b.materia.corto : b.texto}</span>
            {b.ahora && <span className={styles.etiqueta}>Ahora</span>}
          </li>
        ))}
      </ol>
      {listo && (
        <button type="button" className="boton boton--tomate boton--peque" onClick={() => elegirAsignatura(siguiente.asignatura, siguiente.materia.modo)}>
          {siguiente.atrasado ? `Recuperar: ${siguiente.materia.corto} (tocaba a las ${siguiente.inicio})` : `Preparar el siguiente: ${siguiente.materia.corto} (${siguiente.inicio})`}
        </button>
      )}
      {!siguiente && total > 0 && <p className="nota">✅ Horario de hoy cumplido. A descansar.</p>}
      <p className="nota">Si hoy no hay deberes de JS (o están por debajo de tu nivel), ese tomate dáselo a Fundamentos.</p>
    </div>
  );
}
