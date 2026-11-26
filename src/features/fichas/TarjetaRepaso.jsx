import { useState } from 'react';
import styles from './TarjetaRepaso.module.css';

/** Una ficha: primero la pregunta; luego la respuesta, tu truco y si la sabías o no */
export default function TarjetaRepaso({ ficha, alResponder }) {
  const [vista, setVista] = useState(false);
  const responder = (acierto) => {
    setVista(false);
    alResponder(ficha.id, acierto);
  };

  return (
    <div className={styles.tarjeta}>
      <span className="antetitulo">Caja {ficha.caja}</span>
      <p className={styles.pregunta}>{ficha.pregunta}</p>
      {!vista ? (
        <button type="button" className="boton boton--primario" onClick={() => setVista(true)}>
          Ver respuesta
        </button>
      ) : (
        <>
          <p className={styles.respuesta}>{ficha.respuesta}</p>
          {ficha.truco && <p className="nota">🧠 Tu truco: {ficha.truco}</p>}
          <p className="nota">Sé sincero contigo:</p>
          <div className={styles.botones}>
            <button type="button" className="boton boton--secundario" onClick={() => responder(true)}>
              ✅ La sabía
            </button>
            <button type="button" className="boton boton--secundario" onClick={() => responder(false)}>
              ❌ No la sabía
            </button>
          </div>
        </>
      )}
    </div>
  );
}
