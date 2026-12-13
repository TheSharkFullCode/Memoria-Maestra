import styles from './NavSemana.module.css';

const fecha = (d, opciones) => d.toLocaleDateString('es-ES', opciones);

/** «7 – 13 dic» con flechas para ir a semanas anteriores y volver */
export default function NavSemana({ semana, alMover }) {
  const domingo = new Date(semana.lunes);
  domingo.setDate(domingo.getDate() + 6);
  const rango = `${fecha(semana.lunes, { day: 'numeric' })} – ${fecha(domingo, { day: 'numeric', month: 'short' })}`;

  return (
    <div className={styles.nav}>
      <button type="button" className={styles.flecha} onClick={() => alMover(-1)} disabled={!semana.puedeAtras} aria-label="Semana anterior">
        ←
      </button>
      <h2 className={styles.rango}>
        {semana.actual ? 'Esta semana' : 'Semana del'} <span>{rango}</span>
      </h2>
      <button type="button" className={styles.flecha} onClick={() => alMover(1)} disabled={semana.actual} aria-label="Semana siguiente">
        →
      </button>
    </div>
  );
}
