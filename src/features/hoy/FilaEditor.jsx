import styles from './EditorHorario.module.css';

const TIPOS = [['tomate', 'Tomate'], ['descanso', 'Descanso'], ['clase', 'Clase']];

/** Una fila del editor: desde, hasta, tipo, asignatura (si es tomate) o texto (si no) y quitar */
export default function FilaEditor({ bloque: b, asignaturas, alCambiar, alQuitar }) {
  const campo = (nombre) => (e) => alCambiar({ [nombre]: e.target.value });

  return (
    <li className={styles.fila}>
      <input type="time" value={b.inicio} onChange={campo('inicio')} aria-label="Empieza" required />
      <input type="time" value={b.fin} onChange={campo('fin')} aria-label="Termina" required />
      <select value={b.tipo} onChange={campo('tipo')} aria-label="Tipo">
        {TIPOS.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
      </select>
      {b.tipo === 'tomate' ? (
        <select value={b.asignatura} onChange={campo('asignatura')} aria-label="Asignatura">
          {asignaturas.map((a) => <option key={a.id} value={a.id}>{a.corto}</option>)}
          <option value="">Otra cosa</option>
        </select>
      ) : (
        <input value={b.texto ?? ''} onChange={campo('texto')} aria-label="Qué haces" maxLength={60} />
      )}
      <button type="button" className={styles.quitar} onClick={alQuitar} aria-label="Quitar este bloque">✕</button>
    </li>
  );
}
