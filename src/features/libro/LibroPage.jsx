import { Link } from 'react-router-dom';
import Escena from '../../components/ui/Escena.jsx';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useCapitulos } from '../../hooks/useContenido.js';
import styles from './LibroPage.module.css';

/** Índice del libro: la teoría de Memoria Maestra, un capítulo por pantalla */
export default function LibroPage() {
  const capitulos = useCapitulos();
  return (
    <Pantalla antetitulo="El libro · 14 capítulos" titulo="Aprende a" destacado="aprender" entradilla="Basado en Memoria Maestra (Pablo Lomelí) y Técnicas de memorización (Luis Sebastián Pascual).">
      <Ventana ancha color="violeta">
        <div className="texto-visual">
          <div className={styles.intro}>
            <p className="lema">No existe la mala memoria: existe la memoria sin entrenar.</p>
            <p className="nota">Lee un capítulo por tomate en modo Estudiar. Usa las flechas ← → para pasar de página.</p>
            <Link to={`/libro/${capitulos[0].id}`} className="boton boton--primario">Empezar a leer →</Link>
          </div>
          <Escena nombre="libro-ideas" prioridad />
        </div>
      </Ventana>
      <Ventana titulo="Capítulos" ancha color="azul">
        <Rejilla min={15}>
          {capitulos.map((c) => (
            <Link key={c.id} to={`/libro/${c.id}`} className={styles.capitulo} data-color={c.color}>
              <Pieza nombre={c.pieza} tam="sm" estilo="burbuja" color={c.color} decorativa />
              <span>
                <span className={styles.numero}>{c.antetitulo}</span>
                <strong>{c.titulo} {c.destacado}</strong>
              </span>
            </Link>
          ))}
        </Rejilla>
      </Ventana>
    </Pantalla>
  );
}
