import { useMarca } from '../../hooks/useContenido.js';
import styles from './Pie.module.css';

/** Pie con autoría y año calculado */
export default function Pie() {
  const { nombre, autor, lema } = useMarca();
  return (
    <footer className={styles.pie}>
      <div className={`contenedor ${styles.fila}`}>
        <p>
          <strong>{nombre}</strong> · {lema}
        </p>
        <p className="nota">
          © {new Date().getFullYear()} {autor} · Hecho con React y la ayuda de NEXUS
        </p>
      </div>
    </footer>
  );
}
