import { useRecordatorio } from '../../hooks/useRecordatorio.js';
import styles from './CierreTomate.module.css';

/** Tu recordatorio para el tomate que acabas de cumplir: una de tus frases (o de Brian Tracy) */
export default function MiFraseTomate({ tomateId }) {
  const frase = useRecordatorio(tomateId);
  if (!frase) return null;
  return (
    <blockquote className={styles.miFrase}>
      <span>{frase.autor}</span>«{frase.texto}»
    </blockquote>
  );
}
