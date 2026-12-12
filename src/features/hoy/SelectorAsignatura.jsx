import TomateMini from '../../components/ui/TomateMini.jsx';
import { useAsignaturas } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import styles from './SelectorModo.module.css';

/** ¿De qué asignatura es este tomate? Al elegirla se pone su modo; con el tomate en marcha no cambia */
export default function SelectorAsignatura() {
  const asignaturas = useAsignaturas();
  const { estado, elegirAsignatura } = usePomodoro();
  const bloqueado = estado.fase === 'foco';
  const opciones = [...asignaturas, { id: '', corto: 'Otra cosa', color: 'violeta' }];

  return (
    <fieldset className={styles.selector} disabled={bloqueado}>
      <legend className={styles.leyenda}>¿De qué asignatura es este tomate?</legend>
      <div className={styles.opciones}>
        {opciones.map((a) => (
          <button
            key={a.id || 'otra'}
            type="button"
            className={styles.modo}
            data-color={a.color}
            aria-pressed={(estado.asignatura ?? '') === a.id}
            onClick={() => elegirAsignatura(a.id, a.modo)}
          >
            <TomateMini color={a.color} hecho={(estado.asignatura ?? '') === a.id} />
            {a.corto}
          </button>
        ))}
      </div>
      {bloqueado && <p className="nota">🔒 La asignatura se fija al empezar el tomate.</p>}
    </fieldset>
  );
}
