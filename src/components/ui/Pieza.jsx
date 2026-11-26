import { buscarPieza } from '../../data/imagenes.js';
import styles from './Pieza.module.css';

const LADO = { sm: 48, md: 80, lg: 128, xl: 200 };

/**
 * Único componente que pinta los iconos ilustrados.
 * tam: sm | md | lg | xl · estilo: suelta | burbuja · color: tema de colores.css
 */
export default function Pieza({ nombre, tam = 'md', estilo = 'suelta', color, flotar = false, decorativa = false }) {
  const imagen = buscarPieza(nombre);
  if (!imagen) return null;
  const lado = LADO[tam];
  const clases = [styles.pieza, styles[estilo], styles[tam], flotar ? 'flotar' : ''].join(' ');

  return (
    <span className={clases} data-color={color}>
      <img
        src={imagen.src}
        alt={decorativa ? '' : imagen.alt}
        width={lado}
        height={lado}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
