import styles from './EditorHorario.module.css';

/** Una fila del editor: desde, hasta, modo (lo principal y el color del tomate), asignatura y quitar */
export default function FilaEditor({ bloque: b, asignaturas, modos, alCambiar, alQuitar }) {
  const campo = (nombre) => (e) => alCambiar({ [nombre]: e.target.value });
  const modo = b.modo ?? asignaturas.find((a) => a.id === b.asignatura)?.modo ?? modos[0].id;
  const color = modos.find((m) => m.id === modo)?.color;

  return (
    <li className={styles.fila} data-color={color}>
      <input type="time" value={b.inicio} onChange={campo('inicio')} aria-label="Empieza" required />
      <input type="time" value={b.fin} onChange={campo('fin')} aria-label="Termina" required />
      <select value={modo} onChange={campo('modo')} aria-label="Modo (color del tomate)">
        {modos.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
      </select>
      <select value={b.asignatura} onChange={campo('asignatura')} aria-label="Asignatura">
        {asignaturas.map((a) => <option key={a.id} value={a.id}>{a.corto}</option>)}
        <option value="">Otra cosa</option>
      </select>
      <button type="button" className={styles.quitar} onClick={alQuitar} aria-label="Quitar este tomate">✕</button>
    </li>
  );
}
