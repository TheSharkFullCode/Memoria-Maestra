import { useState } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import CaraFicha from './CaraFicha.jsx';
import styles from './NuevaFicha.module.css';

const VACIA = { pregunta: '', respuesta: '', truco: '' };

/** Crear fichas como tarjetas: eliges el tema, escribes la cara A (pregunta) y la cara B (respuesta) y, si quieres, tu truco */
export default function NuevaFicha({ temas, temaInicial }) {
  const { anadirFicha, fichas } = useRegistro();
  const [datos, setDatos] = useState({ ...VACIA, tema: temaInicial });
  const [hechas, setHechas] = useState(0);
  const cambiar = (campo) => (valor) => setDatos((d) => ({ ...d, [campo]: valor }));
  const lista = datos.pregunta.trim() && datos.respuesta.trim();
  const tema = temas.find((t) => t.id === datos.tema);

  const guardar = (evento) => {
    evento.preventDefault();
    if (!lista) return;
    anadirFicha({ ...datos, pregunta: datos.pregunta.trim(), respuesta: datos.respuesta.trim(), truco: datos.truco.trim() });
    setDatos((d) => ({ ...VACIA, tema: d.tema })); setHechas((n) => n + 1);
  };
  const atajo = (e) => (e.key === 'Enter' && (e.ctrlKey || e.metaKey) ? guardar(e) : null);

  return (
    <form className={styles.form} onSubmit={guardar} onKeyDown={atajo}>
      <fieldset className={styles.temas}>
        <legend>¿De qué tema?</legend>
        {temas.map((t) => (
          <button key={t.id} type="button" data-color={t.color ?? 'violeta'} aria-pressed={t.id === datos.tema} onClick={() => cambiar('tema')(t.id)}>
            {t.corto ?? t.nombre}
          </button>
        ))}
      </fieldset>
      <div className={styles.caras}>
        <CaraFicha lado="A" titulo="❓ Pregunta" color="violeta" valor={datos.pregunta} alCambiar={cambiar('pregunta')} ejemplo="¿Qué devuelve el método map de un array?" max={200} />
        <CaraFicha lado="B" titulo="✅ Respuesta" color="menta" valor={datos.respuesta} alCambiar={cambiar('respuesta')} ejemplo="Un array nuevo con el resultado de aplicar la función a cada elemento." max={400} />
      </div>
      <label className={styles.truco}>
        <span>💡 Tu truco para recordarla <small>(opcional)</small></span>
        <input value={datos.truco} onChange={(e) => cambiar('truco')(e.target.value)} placeholder="Ej.: un mapa que copia el país entero, ciudad por ciudad" maxLength={160} />
      </label>
      <div className={styles.pie}>
        <button type="submit" className="boton boton--primario" disabled={!lista}>+ Añadir ficha</button>
        <span className="nota">o pulsa Ctrl + Enter</span>
        {hechas > 0 ? <span className={styles.ok} role="status">✨ ¡Ficha añadida a {tema?.corto ?? tema?.nombre}! Ya tienes {fichas.filter((f) => f.tema === datos.tema).length} en este tema.</span> : null}
      </div>
    </form>
  );
}
