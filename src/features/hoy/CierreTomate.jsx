import { useState } from 'react';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import Pieza from '../../components/ui/Pieza.jsx';
import MiFraseTomate from './MiFraseTomate.jsx';
import styles from './CierreTomate.module.css';

/** Al terminar un tomate: la hoja en blanco. Escribe lo que recuerdas sin mirar */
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
      <div className={styles.cabeza}>
        <Pieza nombre="lapiz" tam="sm" decorativa />
        <p className="rotulo">¡Tomate cumplido! 🍅 ¿Qué recuerdas?</p>
      </div>
      <MiFraseTomate tomateId={estado.pendienteNota} />
      <label className="sr-only" htmlFor="nota-tomate">
        Lo que recuerdas de este tomate
      </label>
      <textarea
        id="nota-tomate"
        rows={3}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Sin mirar: escribe en una o dos líneas lo que has aprendido."
      />
      <div className={styles.botones}>
        <button type="submit" className="boton boton--primario boton--peque">
          Guardar
        </button>
        <button type="button" className="boton boton--secundario boton--peque" onClick={cerrarNota}>
          Ahora no
        </button>
      </div>
    </form>
  );
}
