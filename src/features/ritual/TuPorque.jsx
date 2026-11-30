import styles from './TuPorque.module.css';

/** Tu porqué de hoy en una frase. Se guarda solo, marca el paso 2 y puedes pasarlo a tus frases */
export default function TuPorque({ porque, alEscribir, guardada, alGuardar }) {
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
        {listo ? '✓ Guardado para hoy. Léelo en voz alta antes de cada tomate.' : 'Una sola frase. Se guarda sola y marca el paso 2.'}
      </p>
      {listo &&
        (guardada ? (
          <p className={styles.yaEsta}>⭐ Esta frase ya está en tus frases</p>
        ) : (
          <button type="button" className="boton boton--primario boton--peque" onClick={() => alGuardar(porque)}>
            ⭐ Guardar en mis frases
          </button>
        ))}
    </div>
  );
}
