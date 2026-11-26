import { buscarEscena } from '../../data/imagenes.js';
import styles from './Escena.module.css';

/** Ilustración grande de una pantalla (la columna derecha del patrón texto + imagen) */
export default function Escena({ nombre, prioridad = false, flotar = true }) {
  const escena = buscarEscena(nombre);
  if (!escena) return null;

  return (
    <img
      className={`${styles.escena} ${flotar ? 'flotar' : ''}`}
      src={escena.src}
      alt={escena.alt}
      width={escena.ancho}
      height={escena.alto}
      loading={prioridad ? 'eager' : 'lazy'}
      fetchPriority={prioridad ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
