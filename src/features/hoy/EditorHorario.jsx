import { useState } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { useAsignaturas } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { indiceDia } from '../../utils/fechas.js';
import { ALCANCES, anadirBloque, cambiarBloque, quitarBloque } from '../../utils/horario-editar.js';
import FilaEditor from './FilaEditor.jsx';
import styles from './EditorHorario.module.css';

const OPCIONES = [['dia', 'Solo este día'], ['laborables', 'De lunes a viernes'], ['finde', 'Sábado y domingo'], ['semana', 'Toda la semana']];

/** Edita el horario de hoy (horas, tipo, asignatura, añadir y quitar) y guárdalo para este día o para varios */
export default function EditorHorario({ alTerminar }) {
  const { horario, guardarDia, restablecerDia } = useRegistro();
  const asignaturas = useAsignaturas();
  const ahora = useAhora(60_000);
  const indice = indiceDia(ahora);
  const [dia, setDia] = useState(() => horario[indice]);
  const [alcance, setAlcance] = useState('dia');
  const primera = asignaturas[0]?.id ?? '';
  const nombreDia = new Date(ahora).toLocaleDateString('es-ES', { weekday: 'long' });

  const guardar = (evento) => (evento.preventDefault(), guardarDia(indice, dia, ALCANCES[alcance]), alTerminar());
  const restablecer = () => (restablecerDia(indice), alTerminar());

  return (
    <form className={styles.editor} onSubmit={guardar} aria-label={`Editar el horario del ${nombreDia}`}>
      <ol className={styles.lista}>
        {dia.map((b, i) => (
          <FilaEditor key={`${i}-${b.inicio}`} bloque={b} asignaturas={asignaturas} alCambiar={(c) => setDia((d) => cambiarBloque(d, i, c, primera))} alQuitar={() => setDia((d) => quitarBloque(d, i))} />
        ))}
      </ol>
      <div className={styles.anadir}>
        <button type="button" onClick={() => setDia((d) => anadirBloque(d, 'tomate', primera))}>+ Tomate</button>
        <button type="button" onClick={() => setDia((d) => anadirBloque(d, 'descanso'))}>+ Descanso</button>
      </div>
      <div className={styles.pie}>
        <label>Guardar para
          <select value={alcance} onChange={(e) => setAlcance(e.target.value)}>
            {OPCIONES.map(([valor, texto]) => <option key={valor} value={valor}>{valor === 'dia' ? `Solo los ${nombreDia.endsWith('s') ? nombreDia : `${nombreDia}s`}` : texto}</option>)}
          </select>
        </label>
        <button type="submit" className="boton boton--primario boton--peque">✓ Guardar</button>
        <button type="button" className="boton boton--secundario boton--peque" onClick={alTerminar}>Cancelar</button>
        <button type="button" className={styles.restablecer} onClick={restablecer}>↺ Horario de siempre</button>
      </div>
    </form>
  );
}
