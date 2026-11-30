import { useFrase } from '../../hooks/useFrase.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import RetoFrase from './RetoFrase.jsx';
import styles from './FraseDelDia.module.css';

/** El reto de la frase de Brian Tracy: léela, escríbela de memoria y suma frases memorizadas */
export default function FraseDelDia() {
  const { frase, cambiaEn, memorizada, cuenta, otra, cumplir } = useFrase();
  return (
    <div className={styles.frase}>
      <div className={styles.marcador}>
        <span>
          🧠 <b>{cuenta.total}</b> {cuenta.total === 1 ? 'frase memorizada' : 'frases memorizadas'} · hoy <b>{cuenta.hoy}</b>
        </span>
        <span className={styles.cambia}>⏳ Nueva frase en {formatearMinutos(cambiaEn / 60_000)}</span>
      </div>
      <RetoFrase key={frase.texto} frase={frase} memorizada={memorizada} alCumplir={cumplir} />
      <button type="button" className="boton boton--secundario boton--peque" onClick={otra}>
        Otra frase ↻
      </button>
    </div>
  );
}
