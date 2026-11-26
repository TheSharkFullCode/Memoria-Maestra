import { Link } from 'react-router-dom';
import Escena from '../components/ui/Escena.jsx';
import styles from './NoEncontrada.module.css';

/** Página 404 */
export default function NoEncontrada() {
  return (
    <div className={`contenedor aparecer ${styles.pagina}`}>
      <Escena nombre="portatil-codigo" />
      <h1 className={styles.titulo}>
        Esta página <span className="texto-grad">no existe</span>
      </h1>
      <p className="nota">Como un circo sin carpa: 404 (c-r-c). Vuelve a tu tomate.</p>
      <Link to="/" className="boton boton--tomate">
        Ir a Hoy
      </Link>
    </div>
  );
}
