import { useState } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import styles from './NuevaFicha.module.css';

const VACIA = { pregunta: '', respuesta: '', truco: '' };

/** Formulario para crear una ficha: pregunta, respuesta y el truco (imagen VEIAS) que la recuerda */
export default function NuevaFicha({ temas, temaInicial }) {
  const { anadirFicha } = useRegistro();
  const [datos, setDatos] = useState({ ...VACIA, tema: temaInicial });
  const cambiar = (campo) => (e) => setDatos((d) => ({ ...d, [campo]: e.target.value }));

  const guardar = (evento) => {
    evento.preventDefault();
    if (!datos.pregunta.trim() || !datos.respuesta.trim()) return;
    anadirFicha(datos);
    setDatos((d) => ({ ...VACIA, tema: d.tema }));
  };

  return (
    <form className={styles.form} onSubmit={guardar}>
      <label>
        Tema
        <select value={datos.tema} onChange={cambiar('tema')}>
          {temas.map((t) => (
            <option key={t.id} value={t.id}>{t.nombre ?? t.corto}</option>
          ))}
        </select>
      </label>
      <label>
        Pregunta
        <input value={datos.pregunta} onChange={cambiar('pregunta')} placeholder="¿Qué devuelve map?" required />
      </label>
      <label>
        Respuesta
        <input value={datos.respuesta} onChange={cambiar('respuesta')} placeholder="Un array nuevo" required />
      </label>
      <label>
        Tu truco para recordarla (opcional)
        <input value={datos.truco} onChange={cambiar('truco')} placeholder="Un mapa que copia el país entero" />
      </label>
      <button type="submit" className="boton boton--primario">
        + Añadir ficha
      </button>
    </form>
  );
}
