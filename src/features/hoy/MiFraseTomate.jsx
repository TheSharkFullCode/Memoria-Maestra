import { useRegistro } from '../../hooks/useRegistro.js';
import { fraseAlAzar } from '../../utils/mis-frases.js';
import styles from './CierreTomate.module.css';

/** Una de tus propias frases, al azar, para el tomate que acabas de cumplir */
export default function MiFraseTomate({ tomateId }) {
  const { misFrases } = useRegistro();
  const miFrase = fraseAlAzar(misFrases, tomateId);
  if (!miFrase) return null;
  return (
    <blockquote className={styles.miFrase}>
      <span>Tu frase</span>«{miFrase.texto}»
    </blockquote>
  );
}
