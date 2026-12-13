import { cifraTomates, textoDiferencia, textoMeta } from '../../utils/textos-semana.js';
import CifrasSemana from './CifrasSemana.jsx';
import MedidorDias from './MedidorDias.jsx';
import NavSemana from './NavSemana.jsx';
import styles from './PanelSemana.module.css';

/** El panel de tinta: los tomates de la semana frente a la meta real, los 7 días y las cifras */
export default function PanelSemana({ semana, alMover }) {
  const { panel, actual } = semana;
  const progreso = Math.min(100, (panel.tomates / panel.meta.reto) * 100);
  const marca = (panel.meta.minimo / panel.meta.reto) * 100;

  return (
    <section className="panel-tinta" aria-label="Resumen de la semana">
      <NavSemana semana={semana} alMover={alMover} />
      <div className={styles.cuerpo}>
        <div className={styles.resumen}>
        <p className={styles.total}>
          {cifraTomates(panel.tomates)}
          <span> de {panel.meta.reto} tomates</span>
        </p>
        <div className={styles.meta}>
          <div className={styles.carril} role="progressbar" aria-label="Tomates de la semana frente al reto" aria-valuemin={0} aria-valuemax={panel.meta.reto} aria-valuenow={Math.round(panel.tomates * 10) / 10}>
            <span className={styles.relleno} style={{ inlineSize: `${progreso}%` }} />
            <span className={styles.marca} style={{ insetInlineStart: `${marca}%` }} />
          </div>
          <p className={styles.marcas}>
            <span style={{ insetInlineStart: `${marca}%` }}>Mínimo {panel.meta.minimo}</span>
            <span>Reto {panel.meta.reto}</span>
          </p>
          <p className={styles.frase}>{textoMeta(panel, actual)}</p>
          <p className={styles.compara}>{textoDiferencia(panel.diferencia)}</p>
        </div>
        </div>
        <MedidorDias panel={panel} />
      </div>
      <CifrasSemana panel={panel} />
    </section>
  );
}
