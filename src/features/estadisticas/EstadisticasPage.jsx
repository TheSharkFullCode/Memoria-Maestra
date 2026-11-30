import { useState } from 'react';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pestanas from '../../components/ui/Pestanas.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import AvisoSemanaVacia from './AvisoSemanaVacia.jsx';
import Navegador from './Navegador.jsx';
import { useDatosRango } from './useDatosRango.js';
import { useRango } from './useRango.js';
import VistaMes from './VistaMes.jsx';
import VistaSemana from './VistaSemana.jsx';
import VentanaCopias from './VentanaCopias.jsx';
import styles from './EstadisticasPage.module.css';

const VISTAS = [
  { id: 'semana', texto: 'Semana' },
  { id: 'mes', texto: 'Mes' },
];

/** Gráficas: qué días, a qué modos y a qué horas dedicas tu tiempo */
export default function EstadisticasPage() {
  const [vista, setVista] = useState('semana');
  const [desplazamiento, setDesplazamiento] = useState(0);
  const ahora = useAhora(60_000);
  const rango = useRango(vista, desplazamiento, ahora);
  const datos = useDatosRango(rango, ahora);
  const cambiarVista = (id) => {
    setVista(id);
    setDesplazamiento(0);
  };

  return (
    <Pantalla antetitulo="Estadísticas" titulo="Lo que se mide" destacado="se mejora" entradilla="Cada minuto de cada tomate, repartido por días, modos y horas.">
      <Ventana ancha color="azul">
        <div className={styles.barra}>
          <Pieza nombre="grafico-barras" tam="sm" decorativa />
          <Pestanas opciones={VISTAS} activa={vista} alCambiar={cambiarVista} etiqueta="Periodo" />
          <Navegador titulo={rango.titulo} alCambiar={(paso) => setDesplazamiento((d) => d + paso)} puedeAvanzar={desplazamiento < 0} />
        </div>
      </Ventana>
      {vista === 'semana' && desplazamiento === 0 && datos.total === 0 && (
        <AvisoSemanaVacia alVerAnterior={() => setDesplazamiento(-1)} />
      )}
      {vista === 'semana' ? <VistaSemana datos={datos} /> : <VistaMes datos={datos} />}
      <VentanaCopias />
    </Pantalla>
  );
}
