import { contarCopas, copaMasCerca } from '../../utils/copas.js';
import { formatearDecimal } from '../../utils/tiempo.js';
import Tesoro from './Tesoro.jsx';
import styles from './Tesoros.module.css';

const MAX_ICONOS = 10;
const fila = (icono, n) => (n > MAX_ICONOS ? `${icono.repeat(MAX_ICONOS)} +${n - MAX_ICONOS}` : icono.repeat(n));

/** Tus tres tesoros: diamantes por horas de foco, el fuego de tu racha y tu vitrina de copas */
export default function Tesoros({ juego, tesoros }) {
  const { diamantes, fuego, mejorRacha } = tesoros;
  const cerca = copaMasCerca(juego.copas);
  const desdeFuego = fuego.actual?.dias ?? 0;
  const avanceFuego = fuego.siguiente ? ((juego.racha - desdeFuego) / (fuego.siguiente.dias - desdeFuego)) * 100 : 100;

  return (
    <div className={styles.tesoros}>
      <Tesoro color="azul" titulo="Diamantes" cifra={diamantes.ganados} iconos={fila('💎', diamantes.ganados) || '◇'} avance={diamantes.porcentaje}
        nota={`Te faltan ${formatearDecimal(diamantes.falta)} h de foco para el siguiente 💎 (1 cada 10 h).`} />
      <Tesoro color="naranja" titulo={fuego.actual ? `Racha · ${fuego.actual.nombre}` : 'Racha'} cifra={`${juego.racha} ${juego.racha === 1 ? 'día' : 'días'}`}
        iconos={fuego.actual ? '🔥'.repeat(fuego.actual.llamas) : '·'} avance={avanceFuego}
        nota={`${fuego.siguiente ? `Faltan ${fuego.faltan} ${fuego.faltan === 1 ? 'día' : 'días'} para ${fuego.siguiente.nombre} ${'🔥'.repeat(fuego.siguiente.llamas)}. ` : '¡Fuego máximo! '}Tu mejor racha: ${mejorRacha} días.`} />
      <Tesoro color="violeta" titulo="Copas" cifra={contarCopas(juego.copas)}
        iconos={juego.copas.map((c) => c.actual?.medalla ?? '▫️').join(' ')} avance={cerca ? cerca.porcentaje : 100}
        nota={cerca ? `Próxima: ${cerca.siguiente.medalla} ${cerca.siguiente.nombre} en ${cerca.modo.nombre}. Faltan ${formatearDecimal(cerca.falta)} tomates.` : '¡Todas las copas ganadas!'} />
    </div>
  );
}
