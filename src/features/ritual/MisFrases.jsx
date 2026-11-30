import { useState } from 'react';
import { MAX_FRASE } from '../../data/mis-frases.js';
import { yaGuardada } from '../../utils/mis-frases.js';
import styles from './MisFrases.module.css';

/** Tu colección de frases propias: añade tantas como quieras; te sale una al terminar cada tomate */
export default function MisFrases({ frases, alGuardar, alBorrar }) {
  const [texto, setTexto] = useState('');
  const repetida = yaGuardada(frases, texto);

  const guardar = (evento) => {
    evento.preventDefault();
    if (texto.trim().length < 3 || repetida) return;
    alGuardar(texto);
    setTexto('');
  };

  return (
    <div className={styles.misFrases}>
      <p className="nota">
        Tienes <b>{frases.length}</b> {frases.length === 1 ? 'frase' : 'frases'}. Al terminar cada tomate completo te sale una al azar.
      </p>
      <form className={styles.nueva} onSubmit={guardar}>
        <label htmlFor="nueva-frase" className="sr-only">Nueva frase</label>
        <input id="nueva-frase" className={styles.campo} value={texto} maxLength={MAX_FRASE} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe una frase tuya que te dé fuerza…" />
        <button type="submit" className="boton boton--primario boton--peque" disabled={texto.trim().length < 3 || repetida}>
          ＋ Nueva frase
        </button>
      </form>
      {repetida && <p className="nota">Esa frase ya la tienes guardada.</p>}
      <ul className={styles.lista}>
        {frases.map((f) => (
          <li key={f.id} className={styles.frase}>
            <blockquote>«{f.texto}»</blockquote>
            <button type="button" className={styles.borrar} onClick={() => window.confirm('¿Borrar esta frase?') && alBorrar(f.id)} aria-label={`Borrar la frase: ${f.texto}`}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
