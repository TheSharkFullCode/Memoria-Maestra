import styles from './Diario.module.css';

/** Lo que apuntaste ese día: la tarea concreta de cada tomate y lo que recordaste al cerrarlo */
export default function ApuntesDia({ tomates }) {
  const apuntes = tomates.filter((t) => t.materia || t.nota);
  if (apuntes.length === 0) return null;

  return (
    <ul className={styles.apuntes}>
      {apuntes.map((t) => (
        <li key={t.id}>
          {t.materia ? <p><span aria-hidden="true">📌</span> {t.materia}</p> : null}
          {t.nota ? <p className={styles.recuerdo}><span aria-hidden="true">📝</span> {t.nota}</p> : null}
        </li>
      ))}
    </ul>
  );
}
