import Cifra from '../../components/ui/Cifra.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import { porcentajeFoco } from '../../utils/conexion.js';
import { formatearHora, formatearMinutos } from '../../utils/tiempo.js';
import styles from './DiaADia.module.css';

/** Hora del día con más minutos de foco (sumando todos los días) */
function horaPico(mapa) {
  const porHora = Array.from({ length: 24 }, (_, h) => mapa.reduce((s, fila) => s + fila[h], 0));
  const maximo = Math.max(...porHora);
  return maximo > 0 ? `${porHora.indexOf(maximo)}:00` : '—';
}

/** Las cifras clave de un periodo, en vivo (con la hora de la última actualización y el tomate en marcha) */
export default function CifrasRango({ datos }) {
  const { total, conexion, completos, mejorDia, mapa } = datos;
  const mejor = mejorDia.total > 0 ? mejorDia.dia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' }) : '—';
  const foco = porcentajeFoco(total, conexion);

  return (
    <>
    <p className={styles.vivo}>
      <span aria-hidden="true" />
      En vivo · actualizado a las {formatearHora(datos.actualizado)}
      {datos.enMarcha >= 1 ? ` · incluye ${formatearMinutos(Math.floor(datos.enMarcha))} del tomate en marcha` : ''}
    </p>
    <Rejilla min={9}>
      <Cifra pieza="tomate-pomodoro" valor={completos} texto="tomates completos" color="coral" />
      <Cifra pieza="cronometro" valor={formatearMinutos(total)} texto="de foco" color="azul" />
      <Cifra pieza="portatil" valor={formatearMinutos(conexion)} texto={`conectado (${foco} % en foco)`} color="violeta" />
      <Cifra pieza="trofeo" valor={mejor} texto="el día que más estudiaste" color="naranja" />
      <Cifra pieza="sol-amanecer" valor={horaPico(mapa)} texto="tu hora más productiva" color="menta" />
    </Rejilla>
    </>
  );
}
