import { useEstadosDia } from '../../hooks/useContenido.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './Constancia.module.css';

const LEYENDA = ['vacio', 'algo', 'minimo', 'reto'];

/** Tarjeta clara y baja: calendario pequeño de 4 semanas (un cuadro por día) y tres cifras de constancia en fila */
export default function Constancia({ datos }) {
  const estados = useEstadosDia();
  const fecha = (d) => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <section className={styles.constancia} aria-labelledby="titulo-constancia">
      <div className={styles.calendario}>
        <h2 id="titulo-constancia" className={styles.titulo}>Últimas 4 semanas</h2>
        <p className={styles.cabeceras} aria-hidden="true">{NOMBRES_DIAS.map((n) => <span key={n}>{n.charAt(0)}</span>)}</p>
        <ol className={styles.rejilla}>
          {datos.filas.flat().map((d) => (
            <li key={+d.dia} className={styles.dia} data-estado={d.estado} data-hoy={d.esHoy || undefined} title={`${fecha(d.dia)}: ${formatearMinutos(d.minutos)}`}>
              <span className="sr-only">{fecha(d.dia)}: {estados[d.estado]}, {formatearMinutos(d.minutos)}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.datos}>
        <dl className={styles.cifras}>
          <div><dt>días con foco</dt><dd>{datos.diasConFoco}<span> de {datos.diasPasados}</span></dd></div>
          <div><dt>mejor racha seguida</dt><dd>{datos.mejorRacha}<span> {datos.mejorRacha === 1 ? 'día' : 'días'}</span></dd></div>
          <div><dt>de media cada día que estudias</dt><dd>{formatearMinutos(datos.media)}</dd></div>
        </dl>
        <p className={styles.leyenda} aria-hidden="true">
          {LEYENDA.map((e) => <span key={e} data-estado={e}>{estados[e]}</span>)}
        </p>
      </div>
    </section>
  );
}
