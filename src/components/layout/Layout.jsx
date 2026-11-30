import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useScrollArriba } from '../../hooks/useScrollArriba.js';
import AvisoCierre from './AvisoCierre.jsx';
import Cabecera from './Cabecera.jsx';
import Cargando from './Cargando.jsx';
import Pie from './Pie.jsx';
import styles from './Layout.module.css';

/** Esqueleto de todas las páginas: saltar al contenido + cabecera + página + pie */
export default function Layout() {
  useScrollArriba();
  return (
    <div className={styles.layout}>
      <a className={styles.saltar} href="#contenido">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido" className={styles.main} tabIndex={-1}>
        <Suspense fallback={<Cargando />}>
          <Outlet />
        </Suspense>
      </main>
      <Pie />
      <AvisoCierre />
    </div>
  );
}
