import { useRegistro } from '../../hooks/useRegistro.js';
import { contarPorCaja } from '../../utils/leitner.js';
import styles from './CajasResumen.module.css';

const COLORES = ['coral', 'naranja', 'violeta', 'menta', 'azul', 'rosa'];

/** Cuántas fichas hay en cada caja (y cuántas ya están aprendidas) */
export default function CajasResumen() {
  const { fichas } = useRegistro();
  const cuentas = contarPorCaja(fichas);

  return (
    <ol className={styles.cajas} aria-label="Fichas por caja">
      {cuentas.map((cuenta, i) => (
        <li key={COLORES[i]} className={styles.caja} data-color={COLORES[i]}>
          <strong>{cuenta}</strong>
          <span>{i < 5 ? `Caja ${i + 1}` : '🏆 Sabidas'}</span>
        </li>
      ))}
    </ol>
  );
}
