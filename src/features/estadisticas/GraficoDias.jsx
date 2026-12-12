import { useModos } from '../../hooks/useContenido.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { segmentosBarra } from '../../utils/graficos.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './GraficoDias.module.css';

const ALTO = 200;
const ANCHO_BARRA = 56;
const HUECO = 30;

/** Barras apiladas: foco de cada día por modo y, detrás en gris, el tiempo conectado */
export default function GraficoDias({ porDia }) {
  const modos = useModos();
  const maximo = Math.max(60, ...porDia.map((d) => Math.max(d.total, d.conexion ?? 0)));
  const altoConexion = (m) => ((ALTO - 24) * m) / maximo;

  return (
    <svg className={styles.grafico} viewBox={`0 0 ${7 * (ANCHO_BARRA + HUECO)} ${ALTO + 50}`} role="img" aria-label="Minutos de foco por día de la semana">
      {porDia.map((dia, i) => {
        const x = i * (ANCHO_BARRA + HUECO) + HUECO / 2;
        const { segmentos, cima } = segmentosBarra(modos, dia.porModo, maximo, ALTO - 24, ALTO);
        return (
          <g key={dia.dia.toISOString()}>
            {i >= 5 && <rect className={styles.finde} x={x - 8} y={0} width={ANCHO_BARRA + 16} height={ALTO} rx="10" />}
            {dia.conexion > 0 && (
              <rect className={styles.conexion} x={x - 4} y={ALTO - altoConexion(dia.conexion)} width={ANCHO_BARRA + 8} height={altoConexion(dia.conexion)} rx="8">
                <title>{`Conectado: ${formatearMinutos(dia.conexion)}`}</title>
              </rect>
            )}
            {segmentos.map(({ modo, y, alto }) => (
              <rect key={modo.id} data-color={modo.color} className={styles.segmento} x={x} y={y} width={ANCHO_BARRA} height={alto} rx="6">
                <title>{`${modo.nombre}: ${formatearMinutos(dia.porModo[modo.id])}`}</title>
              </rect>
            ))}
            <text className={styles.valor} x={x + ANCHO_BARRA / 2} y={cima - 6} textAnchor="middle">
              {dia.total > 0 ? formatearMinutos(dia.total) : ''}
            </text>
            <text className={styles.dia} x={x + ANCHO_BARRA / 2} y={ALTO + 24} textAnchor="middle">
              {NOMBRES_DIAS[i]}
            </text>
          </g>
        );
      })}
      <line className={styles.base} x1="0" x2={7 * (ANCHO_BARRA + HUECO)} y1={ALTO} y2={ALTO} />
    </svg>
  );
}
