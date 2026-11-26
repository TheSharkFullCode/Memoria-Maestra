import { Link } from 'react-router-dom';
import { useFlechasTeclado } from '../../hooks/useFlechasTeclado.js';
import styles from './NavegacionPasos.module.css';

/** «Paso 3 de 14», puntos pulsables y Anterior / Siguiente (también con las flechas ← →) */
export default function NavegacionPasos({ pasos, indice, rutaFinal = '/' }) {
  const anterior = pasos[indice - 1];
  const siguiente = pasos[indice + 1];
  useFlechasTeclado(anterior?.ruta, siguiente?.ruta);

  return (
    <nav className={styles.navegacion} aria-label="Pasos">
      <ol className={styles.puntos}>
        {pasos.map((paso, i) => (
          <li key={paso.ruta}>
            <Link to={paso.ruta} className={styles.punto} aria-current={i === indice ? 'step' : undefined} aria-label={paso.titulo} />
          </li>
        ))}
      </ol>
      <p className="nota">
        Paso {indice + 1} de {pasos.length}
      </p>
      <div className={styles.botones}>
        {anterior && (
          <Link to={anterior.ruta} className="boton boton--secundario">
            ← Anterior
          </Link>
        )}
        <Link to={siguiente?.ruta ?? rutaFinal} className="boton boton--primario">
          {siguiente ? 'Siguiente →' : 'Volver al índice'}
        </Link>
      </div>
    </nav>
  );
}
