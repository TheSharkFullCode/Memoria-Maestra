import { useState } from 'react';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import CopaTomate from './CopaTomate.jsx';
import MiFraseTomate from './MiFraseTomate.jsx';
import styles from './CierreTomate.module.css';

/** Al cumplir un tomate: la copa, a qué fue cada minuto, tu frase y el reto de la hoja en blanco */
export default function CierreTomate() {
  const { estado, cerrarNota } = usePomodoro();
  const { anotarTomate } = useRegistro();
  const [texto, setTexto] = useState('');
  if (!estado.pendienteNota) return null;

  const guardar = (evento) => {
    evento.preventDefault();
    if (texto.trim()) anotarTomate(estado.pendienteNota, texto.trim());
    setTexto('');
    cerrarNota();
  };

  return (
    <form className={styles.cierre} onSubmit={guardar}>
      <CopaTomate tomateId={estado.pendienteNota} />
      <MiFraseTomate tomateId={estado.pendienteNota} />
      <label className={styles.etiqueta} htmlFor="nota-tomate">
        🧠 Último reto: <span>sin mirar, ¿qué has aprendido?</span>
      </label>
      <textarea id="nota-tomate" rows={3} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Una o dos líneas. Sacarlo de memoria lo fija el doble." />
      <div className={styles.botones}>
        <button type="submit" className="boton boton--primario boton--peque" disabled={!texto.trim()}>
          💾 Guardar recuerdo
        </button>
        <button type="button" className="boton boton--secundario boton--peque" onClick={cerrarNota}>
          Ahora no
        </button>
      </div>
    </form>
  );
}
