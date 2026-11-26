import { NavLink } from 'react-router-dom';
import { useMenu } from '../../hooks/useContenido.js';
import styles from './Navegacion.module.css';

/** Menú principal (solo en pantallas anchas). El enlace activo se marca con aria-current */
export default function Navegacion() {
  const menu = useMenu();
  return (
    <nav className={styles.nav} aria-label="Principal">
      {menu.map(({ ruta, texto }) => (
        <NavLink key={ruta} to={ruta} end={ruta === '/'} className={styles.enlace}>
          {texto}
        </NavLink>
      ))}
    </nav>
  );
}
