import { useModos } from '../../hooks/useContenido.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { segmentosBarra } from '../../utils/graficos.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './GraficoDias.module.css';

const ALTO = 200;
const ANCHO_BARRA = 56;
const HUECO = 30;

/** Barras apiladas de foco por modo. La escala la marca tu mejor día: así 25 min también se ven */
export default function GraficoDias({ porDia }) {
  const modos = useModos();
  const maximo = Math.max(25, ...porDia.map((d) => d.total));

  return (
    <svg className={styles.grafico} viewBox={`0 0 ${7 * (ANCHO_BARRA + HUECO)} ${ALTO + 62}`} role="img" aria-label="Minutos de foco por día de la semana">
      {porDia.map((dia, i) => {
        const x = i * (ANCHO_BARRA + HUECO) + HUECO / 2;
        const { segmentos, cima } = segmentosBarra(modos, dia.porModo, maximo, ALTO - 28, ALTO);
        return (
          <g key={dia.dia.toISOString()}>
            {i >= 5 && <rect className={styles.finde} x={x - 8} y={0} width={ANCHO_BARRA + 16} height={ALTO} rx="10" />}
            <rect className={styles.carril} x={x} y={28} width={ANCHO_BARRA} height={ALTO - 28} rx="8" />
            {segmentos.map(({ modo, y, alto }) => (
              <rect key={modo.id} data-color={modo.color} className={styles.segmento} x={x} y={y} width={ANCHO_BARRA} height={alto} rx="6">
                <title>{`${modo.nombre}: ${formatearMinutos(dia.porModo[modo.id])}`}</title>
              </rect>
            ))}
            <text className={styles.valor} x={x + ANCHO_BARRA / 2} y={(dia.total > 0 ? cima : ALTO) - 8} textAnchor="middle">
              {dia.total > 0 ? formatearMinutos(dia.total) : '—'}
            </text>
            <text className={styles.dia} x={x + ANCHO_BARRA / 2} y={ALTO + 24} textAnchor="middle">
              {NOMBRES_DIAS[i]}
            </text>
            <text className={styles.conexion} x={x + ANCHO_BARRA / 2} y={ALTO + 46} textAnchor="middle">
              {dia.conexion > 0 ? `💻 ${formatearMinutos(dia.conexion)}` : ''}
            </text>
          </g>
        );
      })}
      <line className={styles.base} x1="0" x2={7 * (ANCHO_BARRA + HUECO)} y1={ALTO} y2={ALTO} />
    </svg>
  );
}
