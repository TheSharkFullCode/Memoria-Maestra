import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useMenu } from '../../hooks/useContenido.js';
import Pieza from '../ui/Pieza.jsx';
import styles from './MenuMovil.module.css';

/** Botón ☰ y panel con todas las secciones (solo en pantallas estrechas) */
export default function MenuMovil() {
  const [abierto, setAbierto] = useState(false);
  const menu = useMenu();
  const cerrar = () => setAbierto(false);

  return (
    <>
      <button
        type="button"
        className={styles.boton}
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? '✕' : '☰'}
      </button>
      {abierto && (
        <nav id="menu-movil" className={styles.panel} aria-label="Menú móvil">
          {menu.map(({ ruta, texto, pieza }) => (
            <NavLink key={ruta} to={ruta} end={ruta === '/'} className={styles.enlace} onClick={cerrar}>
              <Pieza nombre={pieza} tam="sm" decorativa />
              {texto}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
