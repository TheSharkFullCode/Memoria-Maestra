import styles from './TuPorque.module.css';

/** Tu porqué de hoy en una frase. Se guarda solo y marca el paso 2 del ritual */
export default function TuPorque({ porque, alEscribir }) {
  const listo = porque.trim().length >= 3;
  return (
    <div className={`${styles.porque} ${listo ? styles.listo : ''}`}>
      <label htmlFor="mi-porque" className={styles.etiqueta}>
        Hoy estudio para…
      </label>
      <textarea
        id="mi-porque"
        className={styles.campo}
        rows={3}
        maxLength={140}
        value={porque}
        onChange={(e) => alEscribir(e.target.value)}
        placeholder="Ej.: ser programador web y darle una vida mejor a mi familia."
      />
      <p className="nota">
        {listo ? '✓ Guardado. Léelo en voz alta antes de cada tomate.' : 'Una sola frase. Se guarda sola y marca el paso 2.'}
      </p>
    </div>
  );
}
