import { Link } from 'react-router-dom';
import { useMarca } from '../../hooks/useContenido.js';
import Pieza from '../ui/Pieza.jsx';
import CronoConexion from './CronoConexion.jsx';
import MenuMovil from './MenuMovil.jsx';
import MiniTomate from './MiniTomate.jsx';
import Navegacion from './Navegacion.jsx';
import styles from './Cabecera.module.css';

/** Cabecera fija de cristal: marca, menú, tomate en marcha y cronómetro de conexión */
export default function Cabecera() {
  const { nombre } = useMarca();
  return (
    <header className={styles.cabecera}>
      <div className={`contenedor ${styles.fila}`}>
        <Link to="/" className={styles.marca}>
          <Pieza nombre="cerebro-bombilla" tam="sm" decorativa />
          <span className={styles.nombre}>{nombre}</span>
        </Link>
        <Navegacion />
        <div className={styles.extras}>
          <MiniTomate />
          <CronoConexion />
          <MenuMovil />
        </div>
      </div>
    </header>
  );
}
