import { useState } from 'react';
import { parecido, retoSuperado } from '../../utils/reto-frase.js';
import styles from './PruebaFrase.module.css';

/** La frase se oculta: la escribes de memoria y te dice cuánto acertaste y qué palabras faltaron */
export default function PruebaFrase({ frase, alCumplir, alVolver }) {
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState(null);

  const comprobar = (evento) => {
    evento.preventDefault();
    const r = parecido(frase.texto, texto);
    setResultado(r);
    if (retoSuperado(r)) alCumplir();
  };

  return (
    <form className={styles.prueba} onSubmit={comprobar}>
      <label htmlFor="prueba-frase" className={styles.oculta}>
        🙈 Frase oculta: escríbela de memoria
      </label>
      <textarea id="prueba-frase" rows={3} value={texto} onChange={(e) => setTexto(e.target.value)} autoFocus className={styles.campo} />
      {resultado && (
        <p className={styles.casi} role="status">
          Casi: {resultado.porcentaje} % de la frase. Te faltó: <b>{resultado.faltan.join(', ')}</b>
        </p>
      )}
      <div className={styles.botones}>
        <button type="submit" className="boton boton--primario boton--peque" disabled={!texto.trim()}>
          ✓ Comprobar
        </button>
        <button type="button" className="boton boton--secundario boton--peque" onClick={alVolver}>
          👀 Volver a leerla
        </button>
      </div>
    </form>
  );
}
