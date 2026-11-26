import Pieza from '../../components/ui/Pieza.jsx';
import styles from './IdeaCapitulo.module.css';

/** La parte izquierda de un capítulo: ilustración, explicación, idea clave y ejemplo para Oscar */
export default function IdeaCapitulo({ capitulo }) {
  return (
    <div className={styles.idea}>
      <Pieza nombre={capitulo.pieza} tam="xl" flotar decorativa />
      <p>{capitulo.intro}</p>
      <p className={`lema ${styles.clave}`}>💡 {capitulo.idea}</p>
      <div className={styles.ejemplo}>
        <span className="antetitulo">Tu ejemplo</span>
        <p>{capitulo.ejemplo}</p>
      </div>
    </div>
  );
}
