import styles from './Rejilla.module.css';

/** Rejilla adaptable: tantas columnas como quepan con un ancho mínimo («min» en rem) */
export default function Rejilla({ min = 14, children }) {
  return (
    <div className={styles.rejilla} style={{ '--min': `${min}rem` }}>
      {children}
    </div>
  );
}
