import { useModos } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import Pieza from '../../components/ui/Pieza.jsx';
import styles from './SelectorModo.module.css';

/** Elige a qué dedicas el tomate. Puedes cambiar a mitad: el tiempo se apunta donde toca */
export default function SelectorModo() {
  const modos = useModos();
  const { estado, elegirModo } = usePomodoro();
  const actual = modos.find((m) => m.id === estado.modo);

  return (
    <fieldset className={styles.selector}>
      <legend className={styles.leyenda}>¿A qué dedicas este tomate?</legend>
      <div className={styles.opciones}>
        {modos.map((modo) => (
          <button
            key={modo.id}
            type="button"
            className={styles.modo}
            data-color={modo.color}
            aria-pressed={estado.modo === modo.id}
            onClick={() => elegirModo(modo.id)}
          >
            <Pieza nombre={modo.pieza} tam="sm" decorativa />
            {modo.nombre}
          </button>
        ))}
      </div>
      {actual && <p className="nota">💡 {actual.ayuda}</p>}
    </fieldset>
  );
}
