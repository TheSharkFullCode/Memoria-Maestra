import { useState } from 'react';
import { MAX_FRASE } from '../../data/mis-frases.js';
import { yaGuardada } from '../../utils/mis-frases.js';
import styles from './MisFrases.module.css';

/** Escribir una frase tuya nueva (no deja guardar repetidas) */
export default function NuevaFrase({ frases, alGuardar }) {
  const [texto, setTexto] = useState('');
  const repetida = yaGuardada(frases, texto);

  const guardar = (evento) => {
    evento.preventDefault();
    if (texto.trim().length < 3 || repetida) return;
    alGuardar(texto);
    setTexto('');
  };

  return (
    <form className={styles.nueva} onSubmit={guardar}>
      <label htmlFor="nueva-frase" className="sr-only">
        Nueva frase
      </label>
      <input id="nueva-frase" className={styles.campo} value={texto} maxLength={MAX_FRASE} onChange={(e) => setTexto(e.target.value)} placeholder="Una frase tuya que te dé fuerza…" />
      <button type="submit" className="boton boton--primario boton--peque" disabled={texto.trim().length < 3 || repetida}>
        ＋ Añadir
      </button>
      {repetida && <p className="nota">Esa frase ya la tienes.</p>}
    </form>
  );
}
