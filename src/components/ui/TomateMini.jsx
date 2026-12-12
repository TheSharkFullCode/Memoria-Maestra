import { useId } from 'react';
import styles from './TomateMini.module.css';

/**
 * Un tomate pequeño, del mismo estilo que el tomate gigante (brillo, hoja redondeada y rabito),
 * pintado del color de su asignatura. Hecho: lleno, con ✓ y un saltito al aparecer. Pendiente: suave y apagado.
 */
export default function TomateMini({ color, hecho = false, titulo = '' }) {
  const id = useId();
  const accesible = titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true };
  return (
    <svg className={`${styles.tomate} ${hecho ? styles.hecho : styles.pendiente}`} data-color={color} viewBox="0 0 32 32" {...accesible}>
      {titulo && <title>{titulo}</title>}
      <defs>
        <radialGradient id={id} cx=".35" cy=".35" r=".75">
          <stop className={styles.claro} offset="0" />
          <stop className={styles.medio} offset=".55" />
          <stop className={styles.oscuro} offset="1" />
        </radialGradient>
      </defs>
      <circle className={styles.cuerpo} cx="16" cy="18" r="12" fill={`url(#${id})`} />
      <ellipse cx="11.5" cy="13" rx="3.4" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 11.5 13)" />
      <path className={styles.hoja} d="M16 9.2c-2.2-.4-5.6-2-8.2.4 2.8 1.8 5.6 1.6 8.2 0 2.6 1.6 5.4 1.8 8.2 0-2.6-2.4-6-.8-8.2-.4zM16 9.2c-.9 1.2-1 2.6-.4 3.8.9-.9 1.2-2.4.4-3.8z" />
      <path className={styles.rabito} d="M16 4.5v4.5" />
      {hecho && <path className={styles.check} d="M11.5 18.5l3 3 6-6.5" />}
    </svg>
  );
}
