import { NubeContext } from '../../context/contextos.js';
import { useNube } from '../../hooks/useNube.js';
import Pieza from '../ui/Pieza.jsx';
import Entrar from './Entrar.jsx';
import styles from './Entrar.module.css';

/** Antes de abrir la web: entrar, sincronizar con la nube y, cuando todo está unido, mostrar la app */
export default function PuertaNube({ children }) {
  const nube = useNube();

  if (nube.fase === 'entrar') return <Entrar nube={nube} />;
  if (nube.fase === 'sincronizando') {
    return (
      <div className={styles.puerta} role="status">
        <div className={styles.tarjeta}>
          <Pieza nombre="tomate-pomodoro" tam="lg" flotar decorativa />
          <p className={styles.titulo}>Uniendo tus datos con la nube…</p>
        </div>
      </div>
    );
  }
  if (nube.fase === 'error') {
    return (
      <div className={styles.puerta}>
        <div className={styles.tarjeta} role="alert">
          <p>No se pudo conectar con la nube: {nube.error}</p>
          <p className="nota">Tus datos siguen a salvo en este navegador.</p>
          <button type="button" className="boton boton--primario" onClick={nube.reintentar}>Reintentar</button>
          <button type="button" className="boton boton--secundario" onClick={nube.usarLocal}>Seguir sin nube</button>
        </div>
      </div>
    );
  }
  return <NubeContext.Provider value={nube.fase === 'lista' ? nube : null}>{children}</NubeContext.Provider>;
}
