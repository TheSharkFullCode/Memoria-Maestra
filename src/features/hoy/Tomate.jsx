import styles from './Tomate.module.css';

const RADIO = 108;
const VUELTA = 2 * Math.PI * RADIO;

/** El tomate gigante en SVG: el anillo se va llenando con el progreso (0 → 1) */
export default function Tomate({ progreso, reloj, rotulo, fase, enMarcha }) {
  const clases = `${styles.tomate} ${styles[fase]} ${enMarcha ? styles.latido : ''}`;
  return (
    <svg className={clases} viewBox="0 0 240 240" role="img" aria-label={`${rotulo}: quedan ${reloj}`}>
      <defs>
        <radialGradient id="cuerpo" cx=".35" cy=".35" r=".75">
          <stop className={styles.claro} offset="0" />
          <stop className={styles.medio} offset=".55" />
          <stop className={styles.oscuro} offset="1" />
        </radialGradient>
        <linearGradient id="hoja" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5ee6a8" />
          <stop offset="1" stopColor="#0f9d76" />
        </linearGradient>
      </defs>
      <circle className={styles.pista} cx="120" cy="124" r={RADIO} />
      <circle
        className={styles.anillo}
        cx="120"
        cy="124"
        r={RADIO}
        strokeDasharray={VUELTA}
        strokeDashoffset={VUELTA * (1 - progreso)}
        transform="rotate(-90 120 124)"
      />
      <circle cx="120" cy="128" r="90" fill="url(#cuerpo)" />
      <ellipse cx="88" cy="92" rx="22" ry="13" fill="#fff" opacity=".35" transform="rotate(-30 88 92)" />
      <path d="M120 44c-10 4-26-2-36 10 14 4 26 4 36-2 10 6 22 6 36 2-10-12-26-6-36-10z" fill="url(#hoja)" />
      <path d="M120 30v20" stroke="#0f9d76" strokeWidth="7" strokeLinecap="round" />
      <text className={styles.reloj} x="120" y="138" textAnchor="middle">
        {reloj}
      </text>
      <text className={styles.rotulo} x="120" y="166" textAnchor="middle">
        {rotulo}
      </text>
    </svg>
  );
}
