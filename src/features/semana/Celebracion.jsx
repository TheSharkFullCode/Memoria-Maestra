import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import Pieza from '../../components/ui/Pieza.jsx';
import { CLAVES } from '../../data/config.js';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { textoPuntos } from '../../utils/juego.js';
import { crearLogros } from '../../utils/logros.js';
import Confeti from './Confeti.jsx';
import styles from './Celebracion.module.css';

/** Copa, confeti, puntos y frase cuando consigues algo. Cada logro se celebra una sola vez */
export default function Celebracion({ juego }) {
  const [vistos, setVistos] = useLocalStorage(CLAVES.celebrados, []);
  const logros = useMemo(() => crearLogros(juego), [juego]);
  const logro = logros.find((l) => !vistos.includes(l.clave));
  if (!logro) return null;

  const cerrar = () => setVistos((v) => [...v.slice(-100), logro.clave]);

  return createPortal(
    <div className={styles.fondo} role="dialog" aria-modal="true" aria-labelledby="titulo-logro" onKeyDown={(e) => e.key === 'Escape' && cerrar()}>
      <Confeti />
      <div className={styles.tarjeta}>
        <span className={styles.copa}>
          <Pieza nombre={logro.pieza} tam="xl" decorativa />
        </span>
        <h2 id="titulo-logro">{logro.titulo}</h2>
        <p>{logro.texto}</p>
        {logro.puntos && <p className={styles.puntos}>{textoPuntos(logro.puntos)}</p>}
        <blockquote className={styles.frase}>
          «{juego.frase.texto}» <cite>— Brian Tracy</cite>
        </blockquote>
        <button type="button" className="boton boton--primario" onClick={cerrar} autoFocus>
          ¡A por más! 💪
        </button>
      </div>
    </div>,
    document.body,
  );
}
