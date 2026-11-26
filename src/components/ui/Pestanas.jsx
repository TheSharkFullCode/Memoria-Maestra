import styles from './Pestanas.module.css';

/** Pestañas reutilizables: opciones [{ id, texto }] */
export default function Pestanas({ opciones, activa, alCambiar, etiqueta }) {
  return (
    <div className={styles.pestanas} role="tablist" aria-label={etiqueta}>
      {opciones.map(({ id, texto }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={activa === id}
          className={styles.pestana}
          onClick={() => alCambiar(id)}
        >
          {texto}
        </button>
      ))}
    </div>
  );
}
