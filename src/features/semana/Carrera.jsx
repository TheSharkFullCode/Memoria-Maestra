import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { contarCopas, copaMasCerca } from '../../utils/copas.js';
import { textoPuntosFaltan } from '../../utils/textos-semana.js';
import { formatearDecimal } from '../../utils/tiempo.js';
import styles from './Carrera.module.css';

/** Tu carrera acumulada (no vuelve a 0): nivel, puntos, horas, racha y copas, en pocas líneas */
export default function Carrera({ juego }) {
  const { nivel, puntos, meta, racha, copas, puntosSemana } = juego;
  const horas = juego.total.minutos / 60;
  const cerca = copaMasCerca(copas);

  return (
    <div className={styles.carrera}>
      <div className={styles.nivel}>
        <Pieza nombre={nivel.pieza} tam="sm" decorativa />
        <div>
          <p className={styles.titulo}>{nivel.nombre}</p>
          <p className="nota">Nivel {nivel.numero}{nivel.siguiente ? `. Te faltan ${textoPuntosFaltan(nivel.faltan)} para ${nivel.siguiente.nombre}.` : '.'}</p>
        </div>
      </div>
      <div className={styles.meta} data-color="violeta">
        <p><span>Puntos</span> <strong>{puntos} de {meta.puntos}</strong></p>
        <BarraProgreso valor={(puntos / meta.puntos) * 100} etiqueta={`Puntos: ${puntos} de ${meta.puntos}`} />
      </div>
      <div className={styles.meta} data-color="azul">
        <p><span>Horas de estudio</span> <strong>{formatearDecimal(horas)} de {meta.horas} h</strong></p>
        <BarraProgreso valor={(horas / meta.horas) * 100} etiqueta={`Horas: ${formatearDecimal(horas)} de ${meta.horas}`} />
      </div>
      <dl className={styles.datos}>
        <div><dt>Días seguidos con foco</dt><dd>{racha}</dd></div>
        <div><dt>Puntos esta semana</dt><dd>+{puntosSemana}</dd></div>
        <div><dt>Copas ganadas</dt><dd>{contarCopas(copas)}</dd></div>
      </dl>
      {cerca ? (
        <p className="nota">
          Próxima copa: {cerca.siguiente.medalla} {cerca.siguiente.nombre} en {cerca.modo.nombre}. Te faltan {formatearDecimal(cerca.falta)} tomates.
        </p>
      ) : null}
    </div>
  );
}
